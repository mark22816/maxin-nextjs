"use client";

/**
 * HMOBusiness: get-quote form for HMO business leads.
 *
 * Flow: Submit -> captcha opens -> token verified at /api/verify-turnstile
 *       -> lead saved to Supabase (hmo_business_leads) -> success modal.
 *
 * Values are read with FormData, so every input needs a `name`
 * that matches what submitBusinessType() in lib/submitInsurance.js reads.
 */

import { useRef, useState } from "react";
import Link from "next/link";
import { BusinessTypeForm } from "../../../lib/submitInsuranceform";
import CaptchaModal from "../../../components/capcha";
import SuccessModal from "../../../components/success_message";
import RoundedSelect from "../../../components/rounded_select";

const BUSINESSREGISTERED_OPTIONS = ["Yes", "No"];
const HAVEHMO_OPTIONS = ["Yes", "No"];

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition hover:border-[#1a9cc4] focus:border-[#012289] focus:outline-none focus:ring-4 focus:ring-[#012289]/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#012289]";

// Label + input wrapper. `id` must match the input's id.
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

function Section({ number, title, children }) {
  return (
    <section className="border-t border-gray-200 px-5 py-8 sm:px-10">
      <div className="mb-6 flex items-center gap-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#012289] text-sm font-bold text-white"
        >
          {number}
        </span>
        <h3 className="text-lg font-bold text-[#012289] sm:text-xl">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export default function HMOBusiness() {
  const formRef = useRef(null);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [busy, setBusy] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const [businessRegistered, setBusinessRegistered] = useState("");
  const [haveHmo, setHaveHmo] = useState("");

  // Step 1: open the captcha (browser validation has already run).
  const handleSubmit = (e) => {
    e.preventDefault();
    setCaptchaError("");
    setShowCaptcha(true);
  };

  // Step 2: verify the captcha token, then save the lead.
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

      const { error } = await BusinessTypeForm(new FormData(formRef.current));

      if (error) {
        console.error(error.message, error.code, error.details, error.hint);
        setCaptchaError("Something went wrong. Please try again.");
        return;
      }

      formRef.current.reset();
      setBusinessRegistered("");
      setHaveHmo("");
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
        aria-labelledby="hmo-business-title"
        className="w-full rounded-3xl border border-gray-200 bg-white shadow-[0_8px_30px_rgba(1,34,137,0.06)]"
      >
        {/* Header */}
        <header className="rounded-t-3xl bg-[#f4f8fd] px-5 py-6 sm:px-10">
          <h2 id="hmo-business-title" className="text-xl font-bold text-[#012289] sm:text-2xl">
            Complete the Form Below
          </h2>
          <p className="mt-1 text-sm text-gray-600 sm:text-base">
            Please provide the necessary information in the fields below. Fields marked{" "}
            <span className="text-red-500">*</span> are required.
          </p>
        </header>

        {/* 1. Business Information */}
        <Section number="1" title="Business Information">
          {/* Checkboxes share one name; saved as an array. */}
          {/* One choice only: radios share one name. */}
         <fieldset>
            <legend className={labelClass}>
              Type of Business <span className="text-red-500" aria-hidden="true">*</span>
            </legend>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { value: "SME", label: "Small, Medium Enterprises (SMEs)" },
                { value: "Corporate Account", label: "Corporate Account" },
              ].map((opt, i) => (
                <label key={opt.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="businessType"
                    value={opt.value}
                    required={i === 0}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-[#1a9cc4] peer-checked:border-[#012289] peer-checked:bg-[#012289] peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-[#012289]/15">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="companyName" label="Company Name" required className="sm:col-span-2">
              <input
                id="companyName"
                name="companyName"
                type="text"
                autoComplete="organization"
                required
                placeholder="Please input company name"
                className={inputClass}
              />
            </Field>

            <Field id="natureOfBusiness" label="Nature of Business" required className="sm:col-span-2">
              <input
                id="natureOfBusiness"
                name="natureOfBusiness"
                type="text"
                required
                placeholder="Please input nature of business"
                className={inputClass}
              />
            </Field>

            <Field id="employeeCount" label="Employee Count" required>
              <input
                id="employeeCount"
                name="employeeCount"
                type="number"
                inputMode="numeric"
                min="0"
                required
                placeholder="Please input employee count"
                className={inputClass}
              />
            </Field>

            {/* Optional: empty is saved as null. */}
            <Field id="industrial" label="Industrial">
              <input
                id="industrial"
                name="industrial"
                type="text"
                placeholder="Only include regular employees"
                className={inputClass}
              />
            </Field>

            {/* Yes/No answers are saved as text, not booleans. */}
            <Field id="registeredInPH" label="Is your business registered in the Philippines?" required>
              <RoundedSelect
                id="registeredInPH"
                name="registeredInPH"
                options={BUSINESSREGISTERED_OPTIONS}
                value={businessRegistered}
                onChange={setBusinessRegistered}
                placeholder="Select one..."
                required
              />
            </Field>

            <Field id="hasHMO" label="Do you currently have an HMO?" required>
              <RoundedSelect
                id="hasHMO"
                name="hasHMO"
                options={HAVEHMO_OPTIONS}
                value={haveHmo}
                onChange={setHaveHmo}
                placeholder="Select one..."
                required
              />
            </Field>

            <Field id="startDate" label="Set your preferred start date" required>
              <input
                id="startDate"
                name="startDate"
                type="date"
                required
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* 2. Contact Details */}
        <Section number="2" title="Contact Details">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="contactPerson" label="Contact Person" required className="sm:col-span-2">
              <input
                id="contactPerson"
                name="contactPerson"
                type="text"
                autoComplete="name"
                required
                placeholder="Please input contact person"
                className={inputClass}
              />
            </Field>

            <Field id="email" label="Email" required>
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

            <Field id="contactNumber" label="Contact Number" required>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                placeholder="e.g. +63 912 223 1234"
                className={inputClass}
              />
            </Field>

            <Field id="location" label="Location" required className="sm:col-span-2">
              <input
                id="location"
                name="location"
                type="text"
                autoComplete="street-address"
                required
                placeholder="Please input exact location"
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        {/* 3. Terms & Conditions. Required consent; saved as "Yes" / "No". */}
        <Section number="3" title="Terms & Conditions">
          <div className="rounded-2xl bg-[#f4f8fd] p-4 sm:p-5">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-600 md:text-sm">
              <input
                type="checkbox"
                name="agreed"
                required
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-gray-400 accent-[#012289] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#012289]/40"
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
                    className="font-medium text-[#1d688b] underline hover:text-[#012289]"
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
            className="w-full rounded-xl bg-[#012289] px-12 py-4 text-base font-bold text-white shadow-md shadow-[#012289]/20 transition hover:bg-[#1a9cc4] hover:shadow-lg active:scale-[0.99] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1a9cc4]/40 disabled:cursor-not-allowed disabled:opacity-60"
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