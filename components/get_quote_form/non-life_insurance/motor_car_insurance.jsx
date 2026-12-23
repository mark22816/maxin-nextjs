"use client";

import { useRef, useState } from "react";
import { MotorcarForm } from "../../../lib/submitInsuranceform";
import SuccessModal from "../../../components/success_message";
import CaptchaModal from "../../../components/capcha";
import RoundedSelect from "../../../components/rounded_select";
import useBirthdayAge from "../../../lib/userBirthdayAge";
import { notifyAdmin } from "../../../lib/notifyAdmin";


const SEX_OPTIONS = ["Male", "Female"];
const VEHICLETYPE_OPTIONS = ["Private Car", "Motorcycle", "Commercial Vehicle", "Others"];
const NATURALDISASTER_OPTIONS = ["Yes", "No"];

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

export default function MotorCar() {
  const formRef = useRef(null);
  const { age, today, onBirthdayChange, resetAge } = useBirthdayAge();
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [busy, setBusy] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const [sex, setSex] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [naturalDisaster, setNaturalDisaster] = useState("");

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
      const { error } = await MotorcarForm(formData);

      if (error) {
        console.error(error.message, error.code, error.details, error.hint);
        setCaptchaError("Something went wrong. Please try again.");
        return;
      }

      await notifyAdmin(formData, "Motor Car Insurance");


      formRef.current.reset();
      resetAge();
      setSex("");
      setVehicleType("");
      setNaturalDisaster("");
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
        aria-labelledby="motor-car-title"
        className="w-full rounded-3xl border border-gray-200 bg-white shadow-[0_8px_30px_rgba(1,34,137,0.06)]"
      >
        {/* Header */}
        <header className="rounded-t-3xl bg-[#f4f8fd] px-5 py-6 sm:px-10">
          <h2 id="motor-car-title" className="text-xl font-bold text-[#012289] sm:text-2xl">
            Please Complete the Motor Car Insurance Form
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
              <RoundedSelect
                id="sex"
                name="sex"
                options={SEX_OPTIONS}
                value={sex}
                onChange={setSex}
                required
              />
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
                value={age}
                readOnly
                required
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
        </Section>

        {/* 2. Vehicle Information */}
        <Section number="2" title="Vehicle Information">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="vehicleType" label="Type of Vehicle" required>
              <RoundedSelect
                id="vehicleType"
                name="vehicleType"
                options={VEHICLETYPE_OPTIONS}
                value={vehicleType}
                onChange={setVehicleType}
                placeholder="Select one..."
                required
              />
            </Field>
            <Field id="naturalDisasterCoverage" label="Natural Disaster Coverage?" required>
              <RoundedSelect
                id="naturalDisasterCoverage"
                name="naturalDisasterCoverage"
                options={NATURALDISASTER_OPTIONS}
                value={naturalDisaster}
                onChange={setNaturalDisaster}
                placeholder="Select one..."
                required
              />
            </Field>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="vehicleYearModel" label="Vehicle Year Model" required>
              <input
                id="vehicleYearModel"
                name="vehicleYearModel"
                type="text"
                inputMode="numeric"
                maxLength={4}
                required
                placeholder="Please input year model"
                className={inputClass}
              />
            </Field>
            <Field id="vehicleBrand" label="Vehicle Brand" required>
              <input
                id="vehicleBrand"
                name="vehicleBrand"
                type="text"
                required
                placeholder="Please input Brand"
                className={inputClass}
              />
            </Field>
            <Field id="vehicleColor" label="Vehicle Color" required>
              <input
                id="vehicleColor"
                name="vehicleColor"
                type="text"
                required
                placeholder="Please input vehicle color"
                className={inputClass}
              />
            </Field>
            <Field id="vehicleChassisNo" label="Vehicle Chassis no." required>
              <input
                id="vehicleChassisNo"
                name="vehicleChassisNo"
                type="text"
                required
                placeholder="Please input vehicle chassis no."
                className={inputClass}
              />
            </Field>
            <Field id="vehicleEngineNo" label="Vehicle Engine no." required>
              <input
                id="vehicleEngineNo"
                name="vehicleEngineNo"
                type="text"
                required
                placeholder="Please input vehicle engine no."
                className={inputClass}
              />
            </Field>
          </div>

          <div className="mt-5">
            <label htmlFor="supportingImage" className={labelClass}>
              Upload Files <span className="font-normal text-gray-500">(optional)</span>
            </label>
            <input
              id="supportingImage"
              name="supportingImage"
              type="file"
              accept="image/*"
              className="block w-full cursor-pointer rounded-2xl border border-dashed border-[#1a9cc4]/50 bg-[#f4f8fd] p-3 text-sm text-gray-700 transition-colors hover:border-[#012289] hover:bg-[#eaf2fb] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#012289]/10 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#1a9cc4] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#012289]"
            />
            <p className="mt-1.5 text-xs text-gray-500">
              Please wait for the upload status to display before submitting the form.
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