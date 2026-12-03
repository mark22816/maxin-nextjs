"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let done = false;

    const timer = setTimeout(() => {
      if (!done) {
        setError(
          `Session check timed out. URL set: ${!!process.env
            .NEXT_PUBLIC_SUPABASE_URL}, Key set: ${!!process.env
            .NEXT_PUBLIC_SUPABASE_ANON_KEY}`
        );
      }
    }, 8000);

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        done = true;
        clearTimeout(timer);
        if (error) {
          setError(error.message);
          return;
        }
        if (!data.session) router.replace("/PAGES/admin/login");
        else setReady(true);
      })
      .catch((err) => {
        done = true;
        clearTimeout(timer);
        setError(err.message || "Could not reach Supabase.");
      });

    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.replace("/PAGES/admin/login");
    });

    return () => {
      clearTimeout(timer);
      listener.subscription.unsubscribe();
    };
  }, [router]);

  if (error) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-100 px-4">
        <p className="max-w-md rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-100 text-sm text-slate-500">
        Loading...
      </div>
    );
  }

  return children;
}