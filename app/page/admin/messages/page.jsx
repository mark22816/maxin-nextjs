"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../../../lib/supabase";
import AuthGuard from "../../../../components/admin/auth_guard"; // adjust to where your guard file is
import AdminSidebar, { MobileNav } from "../../../../components/admin/admin_sidebar";
import DeleteSection from "../../../../components/admin/delete_section";

const TABLE = "messageus_insurance_leads";

const formatDate = (v) => {
  if (!v) return "—";
  const d = new Date(v);
  return Number.isNaN(d.getTime())
    ? String(v)
    : d.toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" });
};

const labelOf = (key) =>
  key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const purposeOf = (r) =>
  Array.isArray(r.purpose) ? r.purpose.join(", ") : r.purpose || "—";

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1a9cc4] focus:outline-none focus:ring-2 focus:ring-[#1a9cc4]/30";

/* ---------- Detail drawer ---------- */
function Drawer({ row, onClose, onDeleted }) {
  const skip = new Set(["id", "created_at"]);
  const fields = Object.entries(row).filter(
    ([k, v]) =>
      !skip.has(k) &&
      v !== null &&
      v !== "" &&
      !(Array.isArray(v) && v.length === 0)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />
      <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-gray-200 bg-gray-50 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-[#012289]">{row.full_name || "—"}</h2>
            <p className="mt-0.5 text-sm text-[#14678d]">Message Us</p>
            <p className="mt-0.5 text-xs text-gray-500">{formatDate(row.created_at)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-200"
          >
            ✕
          </button>
        </div>

        <dl className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
          {fields.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{labelOf(k)}</dt>
              <dd className="mt-0.5 whitespace-pre-wrap break-words text-sm text-gray-900">
                {Array.isArray(v) ? v.join(", ") : String(v)}
              </dd>
            </div>
          ))}
        </dl>

        <DeleteSection table={TABLE} id={row.id} noun="message" onDeleted={onDeleted} />
      </div>
    </div>
  );
}

/* ---------- Dashboard ---------- */
function Dashboard({ onSignOut }) {
  const [rows, setRows] = useState([]);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);

    setRows(data ?? []);
    setFailed(Boolean(error));
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const closeDrawer = () => setSelected(null);

  const handleDeleted = () => {
    setRows((prev) => prev.filter((r) => r.id !== selected.id));
    closeDrawer();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        String(r.full_name || "").toLowerCase().includes(q) ||
        String(r.email || "").toLowerCase().includes(q) ||
        String(r.purpose|| "").toLowerCase().includes(q) ||
        String(r.contact || "").replace(/\s/g, "").includes(q.replace(/\s/g, ""))
    );
  }, [rows, query]);

  const todayCount = rows.filter(
    (r) => r.created_at && new Date(r.created_at).toDateString() === new Date().toDateString()
  ).length;
  const weekCount = rows.filter(
    (r) => r.created_at && Date.now() - new Date(r.created_at).getTime() < 7 * 864e5
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 lg:grid lg:grid-cols-[16rem_1fr]">
      <AdminSidebar onSignOut={onSignOut} />

      <div className="min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
          <h1 className="text-lg font-bold text-[#012289] sm:text-xl">Messages</h1>
          <button
            type="button"
            onClick={onSignOut}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 lg:hidden"
          >
            Sign out
          </button>
          <div className="ml-auto w-full sm:w-72">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, contact, purpose"
              aria-label="Search messages"
              className={inputClass}
            />
          </div>
        </header>
        <MobileNav />

        <main className="space-y-6 px-4 py-6 sm:px-8">
          {failed && (
            <p role="alert" className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              Could not read: {TABLE}. Check the table name and the &quot;admin read&quot; policy.
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["Total messages", rows.length, "text-[#012289]"],
              ["Today", todayCount, "text-[#14678d]"],
              ["Last 7 days", weekCount, "text-[#14678d]"],
            ].map(([label, value, color]) => (
              <div key={label} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <p className={`mt-2 text-3xl font-bold ${color}`}>{value}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-end border-b border-gray-200 p-4 sm:p-5">
              <button
                type="button"
                onClick={load}
                disabled={loading}
                className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
              >
                {loading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {/* Scrolls inside the card; the header row stays visible */}
            <div className="max-h-[65vh] overflow-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <thead className="sticky top-0 z-10 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Client</th>
                    <th className="px-5 py-3 font-semibold">Purpose</th>
                    <th className="px-5 py-3 font-semibold">Contact</th>
                    <th className="px-5 py-3 font-semibold">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => setSelected(r)}
                      className="cursor-pointer transition-colors hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#012289]">{r.full_name || "—"}</p>
                        <p className="text-xs text-gray-500">{r.email || "—"}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-700">{purposeOf(r)}</td>
                      <td className="px-5 py-4 text-gray-700">{r.contact || "—"}</td>
                      <td className="px-5 py-4 text-gray-500">{formatDate(r.created_at)}</td>
                    </tr>
                  ))}

                  {!loading && filtered.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-5 py-12 text-center text-gray-500">
                        No messages found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="border-t border-gray-200 px-5 py-3 text-xs text-gray-500">
              Showing {filtered.length} of {rows.length} messages
            </p>
          </section>
        </main>
      </div>

      {selected && (
        <Drawer
          key={selected.id}
          row={selected}
          onClose={closeDrawer}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}

/* ---------- Page ---------- */
export default function MessageUsAdminPage() {
  return (
    <AuthGuard>
      <Dashboard onSignOut={() => supabase.auth.signOut()} />
    </AuthGuard>
  );
}