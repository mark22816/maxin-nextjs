"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import CaptchaModal from "../../../components/capcha";
import { FamilyPlanForm } from "../../../lib/submitInsuranceform";
import SuccessModal from "../../../components/success_message";
import { notifyAdmin } from "../../../lib/notifyAdmin";

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition hover:border-[#1a9cc4] focus:border-[#012289] focus:outline-none focus:ring-4 focus:ring-[#012289]/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#012289]";

function Field({ id, label, required, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && (
          <span className="ml-0.5 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

function Section({ number, title, subtitle, children }) {
  return (
    <section className="border-t border-gray-200 px-5 py-8 sm:px-10">
      <div className="mb-6 flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#012289] text-sm font-bold text-white"
        >
          {number}
        </span>
        <div>
          <h3 className="text-lg font-bold text-[#012289] sm:text-xl">{title}</h3>
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export default function HMOFamily() {
  const formRef = useRef(null);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [busy, setBusy] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setCaptchaError("");
    setShowCaptcha(true);
  };

  const handleToken = async (token) => {
    setBusy(true);
    setCaptchaError("");

    try {
      const verify = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const { success } = await verify.json();

      if (!success) {
        setCaptchaError("Verification failed. Please close and try again.");
        return;
      }

      const formData = new FormData(formRef.current);
      const { error } = await FamilyPlanForm(formData);

      if (error) {
        console.error(error.message, error.code, error.details, error.hint);
        setCaptchaError("Something went wrong. Please try again.");
        return;
      }

      await notifyAdmin(formData, "HMO Family");
     

      formRef.current.reset();
      setShowCaptcha(false);
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      setCaptchaError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        aria-labelledby="hmo-family-title"
        className="w-full rounded-3xl border border-gray-200 bg-white shadow-[0_8px_30px_rgba(1,34,137,0.06)]"
      >
        {/* Header */}
        <header className="rounded-t-3xl bg-[#f4f8fd] px-5 py-6 sm:px-10">
          <h2 id="hmo-family-title" className="text-xl font-bold text-[#012289] sm:text-2xl">
            Complete the Family Plan Form
          </h2>
          <p className="mt-1 text-sm text-gray-600 sm:text-base">
            Please provide the necessary information in the fields below. Fields marked{" "}
            <span className="text-red-500">*</span> are required.
          </p>
        </header>

        {/* 1. Primary Member */}
        <Section number="1" title="Primary Member" subtitle="The person applying for the plan.">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="fullName" label="Full Name" required>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                placeholder="e.g Juan De la Cruz"
                className={inputClass}
              />
            </Field>

            <Field id="birthday" label="Birthday" required>
              <input
                id="birthday"
                name="birthday"
                type="date"
                max={today}
                autoComplete="bday"
                required
                className={inputClass}
              />
            </Field>

            <Field id="email" label="Email Address" required>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder="e.g. juan@mail.com"
                className={inputClass}
              />
            </Field>

            <Field id="mobile" label="Phone no." required>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="0917 123 4567"
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* 2. Family Members (count only) */}
        <Section number="2" title="Family Members" subtitle="How many family members will be insured?">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="familyCount" label="Number of family members to be insured" required>
              <input
                id="familyCount"
                name="familyCount"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                required
                placeholder="e.g. 3"
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* 3. Terms & Conditions */}
        <Section number="3" title="Terms & Conditions">
          <div className="rounded-2xl bg-[#f4f8fd] p-4 sm:p-5">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-600 md:text-sm">
              <input
                type="checkbox"
                name="agreed"
                required
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-gray-400 accent-maxin-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-maxin-blue/40"
              />
              <span className="block space-y-3">
                <span className="block">
                  I agree to receive promotional SMS, emails or calls from MAXIN or its
                  affiliates, subsidiaries, including any person or entities providing
                  services on MAXIN&apos;s behalf, consistent with the purpose for which
                  the information was obtained.
                </span>
                <span className="block">
                  By clicking the Submit button below, you are deemed to have agreed to
                  the collection and use by MAXIN of your information in accordance
                  with its{" "}
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-maxin-cyan underline hover:text-maxin-blue"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </span>
            </label>
          </div>
        </Section>

        {/* Submit */}
        <footer className="border-t border-gray-200 px-5 py-6 sm:px-10">
          <button
            type="submit"
            disabled={busy}
            aria-busy={busy}
            className="w-full rounded-xl bg-maxin-blue px-12 py-4 text-base font-bold text-white shadow-md shadow-[#012289]/20 transition hover:bg-maxin-cyan hover:shadow-lg active:scale-[0.99] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1a9cc4]/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Submitting…" : "Submit Application"}
          </button>
        </footer>
      </form>

      {showCaptcha && (
        <CaptchaModal
          onToken={handleToken}
          onClose={() => setShowCaptcha(false)}
          busy={busy}
          error={captchaError}
        />
      )}
      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </>
  );
}