"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabase";
import AuthGuard from "../../../../components/admin/auth_guard";
import AdminSidebar, { MobileNav } from "../../../../components/admin/admin_sidebar";

const TABLE = "job_postings";
const BUCKET = "job-images";
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

const IMAGES = [
  { value: "/images/careers/manager.jpg", label: "Manager" },
  { value: "/images/careers/Advisors.jpg", label: "Advisors" },
  { value: "/images/careers/staffs.jpg", label: "Staffs" },
];

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1a9cc4] focus:outline-none focus:ring-2 focus:ring-[#1a9cc4]/30";

const fileClass =
  "block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#012289]/10 file:px-3 file:py-2 file:text-sm file:font-medium file:text-[#012289] hover:file:bg-[#012289]/20";

// Storage path of an uploaded image, or null for the built-in /images/... ones
const pathFromUrl = (url) => {
  if (!url || !url.includes("/storage/v1/object/public/")) return null;
  const marker = `/${BUCKET}/`;
  const i = url.indexOf(marker);
  return i === -1 ? null : decodeURIComponent(url.slice(i + marker.length));
};

const checkFile = (file) => {
  if (!file.type.startsWith("image/")) return "Please choose an image file.";
  if (file.size > MAX_SIZE) return "Image must be 5 MB or smaller.";
  return "";
};

const uploadImage = async (file) => {
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { error };
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: data.publicUrl };
};

const removeImage = async (url) => {
  const path = pathFromUrl(url);
  if (path) await supabase.storage.from(BUCKET).remove([path]);
};

/* ---------- Dashboard ---------- */
function Dashboard({ onSignOut }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");

  // Add form
  const [title, setTitle] = useState("");
  const [newPositions, setNewPositions] = useState(1);
  const [image, setImage] = useState(IMAGES[2].value);
  const [file, setFile] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [adding, setAdding] = useState(false);
  const [addMessage, setAddMessage] = useState("");

  // Edit
  const [editingId, setEditingId] = useState(null);
  const [edit, setEdit] = useState(null);
  const [editFileKey, setEditFileKey] = useState(0);
  const [saving, setSaving] = useState(false);
  const [editMessage, setEditMessage] = useState("");

  const [deletingId, setDeletingId] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(TABLE)
      .select("id, title, positions, image")
      .order("created_at", { ascending: true });

    if (error) console.error(error.message);
    setFailed(Boolean(error));
    setRows(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  /* ----- Add ----- */
  const handleAdd = async (e) => {
    e.preventDefault();
    setAddMessage("");

    const name = title.trim();
    if (name.length < 2) {
      setAddMessage("Please enter a position title.");
      return;
    }
    if (file) {
      const problem = checkFile(file);
      if (problem) {
        setAddMessage(problem);
        return;
      }
    }

    setAdding(true);

    let imageUrl = image;
    if (file) {
      const { url, error } = await uploadImage(file);
      if (error) {
        console.error(error.message);
        setAddMessage("Image upload failed. Please try again.");
        setAdding(false);
        return;
      }
      imageUrl = url;
    }

    const { error } = await supabase.from(TABLE).insert({
      title: name,
      positions: Math.max(0, Math.floor(Number(newPositions)) || 0),
      image: imageUrl,
      is_active: true,
    });

    if (error) {
      console.error(error.message);
      if (file) await removeImage(imageUrl);
      setAddMessage("Failed to add. Please try again.");
      setAdding(false);
      return;
    }

    setAdding(false);
    setTitle("");
    setNewPositions(1);
    setImage(IMAGES[2].value);
    setFile(null);
    setFileKey((k) => k + 1);
    setAddMessage(`${name} added.`);
    load();
  };

  /* ----- Edit ----- */
  const startEdit = (row) => {
    setEditingId(row.id);
    setEdit({
      title: row.title,
      positions: String(row.positions),
      image: row.image || IMAGES[2].value,
      file: null,
    });
    setEditFileKey((k) => k + 1);
    setEditMessage("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEdit(null);
    setEditMessage("");
  };

  const handleSaveEdit = async (row) => {
    setEditMessage("");

    const name = edit.title.trim();
    if (name.length < 2) {
      setEditMessage("Please enter a position title.");
      return;
    }
    if (edit.file) {
      const problem = checkFile(edit.file);
      if (problem) {
        setEditMessage(problem);
        return;
      }
    }

    setSaving(true);

    let imageUrl = edit.image;
    if (edit.file) {
      const { url, error } = await uploadImage(edit.file);
      if (error) {
        console.error(error.message);
        setEditMessage("Image upload failed. Please try again.");
        setSaving(false);
        return;
      }
      imageUrl = url;
    }

    const patch = {
      title: name,
      positions: Math.max(0, Math.floor(Number(edit.positions)) || 0),
      image: imageUrl,
    };

    const { error } = await supabase.from(TABLE).update(patch).eq("id", row.id);

    if (error) {
      console.error(error.message);
      if (edit.file) await removeImage(imageUrl);
      setEditMessage("Failed to save. Please try again.");
      setSaving(false);
      return;
    }

    // Clean up the old uploaded image if it was replaced
    if (imageUrl !== row.image) await removeImage(row.image);

    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, ...patch } : r)));
    setSaving(false);
    setMessage(`${name} updated.`);
    cancelEdit();
  };

  /* ----- Delete ----- */
  const handleDelete = async (row) => {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return;

    setDeletingId(row.id);
    setMessage("");
    const { error } = await supabase.from(TABLE).delete().eq("id", row.id);
    setDeletingId(null);

    if (error) {
      console.error(error.message);
      setMessage("Failed to delete. Please try again.");
      return;
    }

    await removeImage(row.image);
    setRows((prev) => prev.filter((r) => r.id !== row.id));
    if (editingId === row.id) cancelEdit();
    setMessage(`${row.title} deleted.`);
  };

  const presetValues = IMAGES.map((i) => i.value);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 lg:grid lg:grid-cols-[16rem_1fr]">
      <AdminSidebar onSignOut={onSignOut} />

      <div className="min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
          <h1 className="text-lg font-bold text-[#012289] sm:text-xl">Job Postings</h1>
          <button
            type="button"
            onClick={onSignOut}
            className="ml-auto rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 lg:hidden"
          >
            Sign out
          </button>
        </header>
        <MobileNav />

        <main className="space-y-6 px-4 py-6 sm:px-8">
          {failed && (
            <p
              role="alert"
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800"
            >
              Could not read: {TABLE}. Check the table name and the &quot;admin read&quot; policy.
            </p>
          )}

          {/* Add a position */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-base font-bold text-[#012289]">Add a position</h2>

            <form onSubmit={handleAdd} className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-3">
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700">
                  Position Title *
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Marketing Associate"
                  className={`mt-1.5 ${inputClass}`}
                />
              </div>

              <div>
                <label htmlFor="newPositions" className="block text-sm font-semibold text-gray-700">
                  Open Positions
                </label>
                <input
                  id="newPositions"
                  type="number"
                  min="0"
                  value={newPositions}
                  onChange={(e) => setNewPositions(e.target.value)}
                  className={`mt-1.5 ${inputClass}`}
                />
              </div>

              <div>
                <label htmlFor="image" className="block text-sm font-semibold text-gray-700">
                  Card Image
                </label>
                <select
                  id="image"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  disabled={Boolean(file)}
                  className={`mt-1.5 ${inputClass} disabled:opacity-50`}
                >
                  {IMAGES.map((i) => (
                    <option key={i.value} value={i.value}>
                      {i.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="upload" className="block text-sm font-semibold text-gray-700">
                  Or upload an image
                </label>
                <input
                  key={fileKey}
                  id="upload"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className={`mt-2.5 ${fileClass}`}
                />
              </div>

              <div className="flex items-center gap-4 sm:col-span-3">
                <button
                  type="submit"
                  disabled={adding}
                  className="rounded-xl bg-[#012289] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#011a6b] disabled:opacity-60"
                >
                  {adding ? "Adding..." : "Add Position"}
                </button>
                {addMessage && <p className="text-sm text-gray-600">{addMessage}</p>}
              </div>
            </form>
          </section>

          {/* Positions list */}
          <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-4 sm:p-5">
              <div>
                <h2 className="text-base font-bold text-[#012289]">Available positions</h2>
                <p className="text-sm text-gray-500">
                  Edit or delete what shows on the careers page.
                </p>
              </div>
              <button
                type="button"
                onClick={load}
                disabled={loading}
                className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
              >
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>

            <ul className="divide-y divide-gray-100">
              {rows.map((r) =>
                editingId === r.id && edit ? (
                  <li key={r.id} className="bg-slate-50 px-5 py-5">
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-semibold text-gray-700">
                          Position Title *
                        </label>
                        <input
                          type="text"
                          value={edit.title}
                          onChange={(e) => setEdit({ ...edit, title: e.target.value })}
                          className={`mt-1.5 ${inputClass}`}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700">
                          Open Positions
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={edit.positions}
                          onChange={(e) => setEdit({ ...edit, positions: e.target.value })}
                          className={`mt-1.5 ${inputClass}`}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700">
                          Card Image
                        </label>
                        <select
                          value={edit.image}
                          onChange={(e) => setEdit({ ...edit, image: e.target.value })}
                          disabled={Boolean(edit.file)}
                          className={`mt-1.5 ${inputClass} disabled:opacity-50`}
                        >
                          {!presetValues.includes(edit.image) && (
                            <option value={edit.image}>Current uploaded image</option>
                          )}
                          {IMAGES.map((i) => (
                            <option key={i.value} value={i.value}>
                              {i.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700">
                          Upload new image
                        </label>
                        <input
                          key={editFileKey}
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setEdit({ ...edit, file: e.target.files?.[0] ?? null })
                          }
                          className={`mt-2.5 ${fileClass}`}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(r)}
                          disabled={saving}
                          className="rounded-xl bg-[#012289] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#011a6b] disabled:opacity-60"
                        >
                          {saving ? "Saving..." : "Save Changes"}
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          disabled={saving}
                          className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-60"
                        >
                          Cancel
                        </button>
                        {editMessage && (
                          <p className="text-sm text-red-600">{editMessage}</p>
                        )}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={r.image}
                        alt=""
                        className="h-14 w-20 shrink-0 rounded-md bg-gray-100 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#012289]">{r.title}</p>
                        <p className="text-xs text-gray-500">
                          Open positions: {r.positions}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(r)}
                        className="rounded-lg border border-gray-300 px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(r)}
                        disabled={deletingId === r.id}
                        className="rounded-lg border border-red-200 px-3.5 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
                      >
                        {deletingId === r.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </li>
                )
              )}

              {!loading && rows.length === 0 && (
                <li className="px-5 py-12 text-center text-gray-500">
                  No job postings found. Add a position above.
                </li>
              )}
            </ul>

            {message && (
              <p className="border-t border-gray-200 px-5 py-3 text-sm text-gray-600">
                {message}
              </p>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function JobPostingsAdminPage() {
  return (
    <AuthGuard>
      <Dashboard onSignOut={() => supabase.auth.signOut()} />
    </AuthGuard>
  );
}