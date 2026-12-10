"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../../../lib/supabase";
import AuthGuard from "../../../../components/admin/auth_guard";
import AdminSidebar, { MobileNav } from "../../../../components/admin/admin_sidebar";
import DeleteSection from "../../../../components/admin/delete_section";

const TABLE = "appointment_request_leads";

const SERVICE_LABELS = {
  consultation: "General Consultation",
  quote: "Request a Quote",
  inquiry: "Product / Policy Inquiry",
  support: "Client Support",
};

const MEETING_LABELS = {
  online: "Online / Video Call",
  "in-office": "In-Office Visit",
};

const todayStr = () => new Date().toLocaleDateString("en-CA");

// preferred_date as YYYY-MM-DD, or "" if none
const dayOf = (r) => (r.preferred_date ? String(r.preferred_date).slice(0, 10) : "");

const formatDate = (v) => {
  if (!v) return "—";
  const d = new Date(v);
  return Number.isNaN(d.getTime())
    ? String(v)
    : d.toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" });
};

// date-only values (YYYY-MM-DD) are parsed as local, not UTC
const formatDay = (v) => {
  if (!v) return "—";
  const d = new Date(String(v).length === 10 ? `${v}T00:00:00` : v);
  return Number.isNaN(d.getTime())
    ? String(v)
    : d.toLocaleDateString("en-PH", { dateStyle: "medium" });
};

const labelOf = (key) =>
  key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#1a9cc4] focus:outline-none focus:ring-2 focus:ring-[#1a9cc4]/30";

const displayValue = (k, v) => {
  if (k === "service") return SERVICE_LABELS[v] ?? v;
  if (k === "meeting_type") return MEETING_LABELS[v] ?? v;
  if (k === "preferred_date") return formatDay(String(v).slice(0, 10));
  return Array.isArray(v) ? v.join(", ") : String(v);
};

function MeetingBadge({ type }) {
  const online = type === "online";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        online ? "bg-blue-50 text-[#012289]" : "bg-teal-50 text-[#14678d]"
      }`}
    >
      {online ? "Online" : "In-Office"}
    </span>
  );
}

/* ---------- Detail drawer ---------- */
function Drawer({ row, onClose, onDeleted }) {
  const skip = new Set(["id", "created_at"]);
  const fields = Object.entries(row).filter(
    ([k, v]) =>
      !k.startsWith("_") &&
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
            <p className="mt-0.5 text-sm text-[#14678d]">
              {SERVICE_LABELS[row.service] ?? row.service ?? "Appointment"}
            </p>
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
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {labelOf(k)}
              </dt>
              <dd className="mt-0.5 whitespace-pre-wrap break-words text-sm text-gray-900">
                {displayValue(k, v)}
              </dd>
            </div>
          ))}
        </dl>

        <DeleteSection table={TABLE} id={row.id} noun="appointment" onDeleted={onDeleted} />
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
  const [meeting, setMeeting] = useState("All");
  const [when, setWhen] = useState("All");
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(TABLE)
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);

    if (error) console.error(error.message);
    setFailed(Boolean(error));
    setRows(
      (data ?? []).map((r, i) => ({ ...r, _key: `${TABLE}-${r.id ?? i}` }))
    );
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const closeDrawer = () => setSelected(null);

  const handleDeleted = () => {
    setRows((prev) => prev.filter((r) => r._key !== selected._key));
    closeDrawer();
  };

  const today = todayStr();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const d = dayOf(r);
      if (meeting !== "All" && r.meeting_type !== meeting) return false;
      if (when === "Upcoming" && !(d && d >= today)) return false;
      if (when === "Past" && !(d && d < today)) return false;
      if (!q) return true;
      return (
        String(r.full_name || "").toLowerCase().includes(q) ||
        String(r.email || "").toLowerCase().includes(q) ||
        String(r.business_name || "").toLowerCase().includes(q) ||
        String(r.phone || "").replace(/\s/g, "").includes(q.replace(/\s/g, ""))
      );
    });
  }, [rows, query, meeting, when, today]);

  const todayCount = rows.filter((r) => dayOf(r) === today).length;
  const upcomingCount = rows.filter((r) => dayOf(r) && dayOf(r) >= today).length;

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 lg:grid lg:grid-cols-[16rem_1fr]">
      <AdminSidebar onSignOut={onSignOut} />

      <div className="min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-8">
          <h1 className="text-lg font-bold text-[#012289] sm:text-xl">Appointments</h1>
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
              placeholder="Search name, email, mobile, business"
              aria-label="Search appointments"
              className={inputClass}
            />
          </div>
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["Total appointments", rows.length, "text-[#012289]"],
              ["Scheduled today", todayCount, "text-[#14678d]"],
              ["Upcoming", upcomingCount, "text-[#14678d]"],
            ].map(([label, value, color]) => (
              <div
                key={label}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <p className={`mt-2 text-3xl font-bold ${color}`}>{value}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-4 sm:p-5">
              <div className="flex flex-wrap gap-3">
                <select
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                  aria-label="Filter by date"
                  className="rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 focus:border-[#1a9cc4] focus:outline-none focus:ring-2 focus:ring-[#1a9cc4]/30"
                >
                  <option value="All">All dates</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Past">Past</option>
                </select>

                <select
                  value={meeting}
                  onChange={(e) => setMeeting(e.target.value)}
                  aria-label="Filter by meeting type"
                  className="rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 focus:border-[#1a9cc4] focus:outline-none focus:ring-2 focus:ring-[#1a9cc4]/30"
                >
                  <option value="All">All meeting types</option>
                  <option value="online">Online</option>
                  <option value="in-office">In-Office</option>
                </select>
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

            {/* Scrolls inside the card; the header row stays visible */}
            <div className="max-h-[65vh] overflow-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <thead className="sticky top-0 z-10 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Client</th>
                    <th className="px-5 py-3 font-semibold">Service</th>
                    <th className="px-5 py-3 font-semibold">Meeting</th>
                    <th className="px-5 py-3 font-semibold">Preferred Date</th>
                    <th className="px-5 py-3 font-semibold">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((r) => (
                    <tr
                      key={r._key}
                      onClick={() => setSelected(r)}
                      className="cursor-pointer transition-colors hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#012289]">{r.full_name || "—"}</p>
                        <p className="text-xs text-gray-500">{r.email || "—"}</p>
                        <p className="text-xs text-gray-500">{r.phone || "—"}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-700">
                        {SERVICE_LABELS[r.service] ?? r.service ?? "—"}
                      </td>
                      <td className="px-5 py-4">
                        <MeetingBadge type={r.meeting_type} />
                      </td>
                      <td className="px-5 py-4 text-gray-700">
                        {formatDay(dayOf(r))}
                        {dayOf(r) === today && (
                          <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                            Today
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-gray-500">{formatDate(r.created_at)}</td>
                    </tr>
                  ))}

                  {!loading && filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center text-gray-500">
                        No appointments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="border-t border-gray-200 px-5 py-3 text-xs text-gray-500">
              Showing {filtered.length} of {rows.length} appointments
            </p>
          </section>
        </main>
      </div>

      {selected && (
        <Drawer
          key={selected._key}
          row={selected}
          onClose={closeDrawer}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}

/* ---------- Page ---------- */
export default function AppointmentsAdminPage() {
  return (
    <AuthGuard>
      <Dashboard onSignOut={() => supabase.auth.signOut()} />
    </AuthGuard>
  );
}