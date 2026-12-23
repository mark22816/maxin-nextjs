"use client";

import { useEffect, useRef, useState } from "react";
import { FireInsuranceForm } from "../../../lib/submitInsuranceform";
import SuccessModal from "../../../components/success_message";
import CaptchaModal from "../../../components/capcha";
import useBirthdayAge from "../../../lib/userBirthdayAge";
import { notifyAdmin } from "../../../lib/notifyAdmin";


const SEX_OPTIONS = ["Male", "Female"];

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition hover:border-[#1a9cc4] focus:border-[#012289] focus:outline-none focus:ring-4 focus:ring-[#012289]/10";

const labelClass = "mb-2 block text-sm font-semibold text-[#012289]";

function Field({ id, label, required, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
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

export default function FireInsurance() {
  const formRef = useRef(null);
  const { age, today, onBirthdayChange, resetAge } = useBirthdayAge();
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [busy, setBusy] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const [sex, setSex] = useState("");
  const [sexOpen, setSexOpen] = useState(false);
  const sexRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sexRef.current && !sexRef.current.contains(e.target)) {
        setSexOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

     

        const formData = new FormData(formRef.current);
        const { error } = await FireInsuranceForm(formData);
  
        if (error) {
          console.error(error.message, error.code, error.details, error.hint);
          setCaptchaError("Something went wrong. Please try again.");
          return;
        }
  
        await notifyAdmin(formData, "Fire Insurance");
  

      formRef.current.reset();
      resetAge();
      setSex("");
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
          aria-labelledby="fire-insurance-title"
          className="w-full rounded-3xl border border-gray-200 bg-white shadow-[0_8px_30px_rgba(1,34,137,0.06)]"
        >
          {/* Header */}
          <header className="rounded-t-3xl bg-[#f4f8fd] px-5 py-6 sm:px-10">
            <h2 id="fire-insurance-title" className="text-xl font-bold text-[#012289] sm:text-2xl">
              Please Complete the Fire Insurance Form
            </h2>
            <p className="mt-1 text-sm text-gray-600 sm:text-base">
              Fields marked <span className="text-red-500">*</span> are required.
            </p>
          </header>

          {/* 1. Client Information */}
          <Section number="1" title="Client Information">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-[1fr_10rem]">
              <Field id="fullName" label="Full Name" required>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Last Name, First Name, Middle Name"
                  className={inputClass}
                />
              </Field>

              <Field id="sex" label="Sex" required>
                <div className="relative" ref={sexRef}>
                  <button
                    type="button"
                    id="sex"
                    onClick={() => setSexOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={sexOpen}
                    className={`${inputClass} relative pr-10 text-left ${
                      sexOpen ? "border-[#012289] ring-4 ring-[#012289]/10" : ""
                    }`}
                  >
                    <span className={sex ? "text-gray-900" : "text-gray-400"}>
                      {sex || "Select"}
                    </span>
                    <svg
                      className={`pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#012289] transition-transform duration-200 ${
                        sexOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Hidden input keeps native "required" validation and FormData value */}
                  <input
                    type="text"
                    name="sex"
                    required
                    value={sex}
                    onChange={() => {}}
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0"
                    tabIndex={-1}
                    aria-hidden="true"
                  />

                  <div
                    role="listbox"
                    className={`absolute z-20 mt-2 w-full origin-top overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-200 ease-out ${
                      sexOpen
                        ? "pointer-events-auto scale-y-100 opacity-100"
                        : "pointer-events-none scale-y-95 opacity-0"
                    }`}
                  >
                    {SEX_OPTIONS.map((opt) => (
                      <div
                        key={opt}
                        role="option"
                        aria-selected={sex === opt}
                        onClick={() => {
                          setSex(opt);
                          setSexOpen(false);
                        }}
                        className={`cursor-pointer px-5 py-3 text-sm transition-colors ${
                          sex === opt
                            ? "bg-[#012289]/5 font-medium text-[#012289]"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                </div>
              </Field>
            </div>

            <Field id="registeredName" label="Registered Name (if any)" className="mt-5">
              <input
                id="registeredName"
                name="registeredName"
                type="text"
                placeholder="Corporation, Partnership"
                className={inputClass}
              />
            </Field>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-[1fr_10rem]">
              <Field
                id="address"
                label="Permanent Address / Principal Place of Business"
                required
              >
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                  placeholder="Unit/Floor No., Building, Street, Barangay, City, Province"
                  className={inputClass}
                />
              </Field>
              <Field id="zipCode" label="Zip Code" required>
                <input
                  id="zipCode"
                  name="zipCode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-[11rem_5rem_1fr_1fr]">
              <Field id="birthday" label="Birthday" required className="col-span-2 lg:col-span-1">
                <input
                  id="birthday"
                  name="birthday"
                  type="date"
                  max={today}
                  autoComplete="bday"
                  required
                  onChange={onBirthdayChange}
                  className={inputClass}
                />
              </Field>
              <Field id="age" label="Age" required>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="0"
                  required
                  value={age}
                  readOnly
                  className={`${inputClass} bg-gray-50`}
                />
              </Field>
              <Field id="placeOfBirth" label="Place of Birth" required>
                <input
                  id="placeOfBirth"
                  name="placeOfBirth"
                  type="text"
                  required
                  className={inputClass}
                />
              </Field>
              <Field id="nationality" label="Nationality" required>
                <input
                  id="nationality"
                  name="nationality"
                  type="text"
                  required
                  className={inputClass}
                />
              </Field>
            </div>
          </Section>

          {/* 2. Details of property to be insured */}
          <Section number="2" title="Details of Property to be Insured">
            <Field id="propertyLocation" label="Location of Property to be Insured" required>
              <input
                id="propertyLocation"
                name="propertyLocation"
                type="text"
                required
                placeholder="Location"
                className={inputClass}
              />
            </Field>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field id="email" label="Email Address" required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </Field>
              <Field id="mobile" label="Mobile Number" required>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="+63 917 123 4567"
                  className={inputClass}
                />
              </Field>
            </div>

            <fieldset className="mt-5">
              <legend className={labelClass}>Use of Property</legend>
              <div className="flex flex-wrap items-center gap-3.5">
                {["Commercial", "Warehouse", "Residence"].map((use) => (
                  <label key={use} className="cursor-pointer">
                    <input
                      type="checkbox"
                      name="propertyUse"
                      value={use}
                      className="peer sr-only"
                    />
                    <span className="block rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-[#1a9cc4] peer-checked:border-[#012289] peer-checked:bg-[#012289] peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-[#012289]/15">
                      {use}
                    </span>
                  </label>
                ))}
                <label className="flex  flex-1 items-center gap-2 text-sm font-semibold text-[#012289]">
                  Others:
                  <input
                    type="text"
                    name="propertyUseOther"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-normal text-gray-900 transition hover:border-[#1a9cc4] focus:border-[#012289] focus:outline-none focus:ring-4 focus:ring-[#012289]/10"
                  />
                </label>
              </div>
            </fieldset>

            <div className="mt-5">
              <label htmlFor="supportingImage" className={labelClass}>
                Supporting Image <span className="font-normal text-gray-500">(optional)</span>
              </label>
              <input
                id="supportingImage"
                name="supportingImage"
                type="file"
                accept="image/*"
                className="block w-full cursor-pointer rounded-2xl border border-dashed border-[#1a9cc4]/50 bg-[#f4f8fd] p-3 text-sm text-gray-700 transition-colors hover:border-[#012289] hover:bg-[#eaf2fb] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#012289]/10 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#1a9cc4] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#012289]"
              />
              <p className="mt-1.5 text-xs text-gray-500">
                Images only, up to 5MB.
              </p>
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
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-gray-400 accent-[#012289] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#012289]/40"
                />
                <span className="block space-y-3">
                  <span className="block">
                    By clicking the Submit button, I acknowledge that I have read and
                    agree to the collection and use of my personal data by MAXIN, as
                    outlined in its Privacy Policy.
                  </span>
                  <span className="block">
                    I consent to receive promotional messages, including SMS, emails,
                    or phone calls, from MAXIN, its affiliates, and subsidiaries, as
                    well as any authorized third-party service providers acting on
                    behalf of MAXIN, in line with the purposes for which my
                    information was collected.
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
