"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase"; // adjust to match your lib folder

export default function DeleteSection({ table, id, noun = "request", onDeleted }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    setError("");

    const { data, error: err } = await supabase
      .from(table)
      .delete()
      .eq("id", id)
      .select();

    setDeleting(false);

    if (err || !data || data.length === 0) {
      setError('Could not delete. Check the "admin delete" policy on this table.');
      return;
    }

    onDeleted();
  };

  return (
    <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
      {error && (
        <p role="alert" className="mb-3 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {!confirming ? (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="w-full rounded-xl border border-red-300 bg-white px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Delete {noun}
        </button>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-gray-700">
            Delete this {noun} permanently? This cannot be undone.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setConfirming(false)}
              disabled={deleting}
              className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Yes, delete"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}