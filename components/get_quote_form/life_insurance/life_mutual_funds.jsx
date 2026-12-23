"use client";
import { submitLifeMutualFund } from "../../../lib/submitInsuranceform";
import SuccessModal from "../../../components/success_message";
import CaptchaModal from "../../../components/capcha"
import Link from "next/link";
import Container from "../../../Layout/container";
import { useEffect, useRef, useState } from "react";
import { notifyAdmin } from "../../../lib/notifyAdmin";


const PRODUCTS = [
    "Life Insurance",
    "Retirement Plans",
    "Health Coverage",
    "Mutual Funds",
    "Savings & Educational Plan",
    "Investment-Linked & VUL Insurance",
];

const SALUTATIONS = ["Mr.", "Ms.", "Mrs."];
const MAX_FILE_MB = 5;

// Change this one value to change the look of the card
const CARD_BG = "rounded-3xl border border-gray-200 bg-white px-5 py-8 shadow-[0_8px_30px_rgba(1,34,137,0.06)] sm:px-10 sm:py-12";

const inputClass = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition focus:outline-none focus:ring-4 ${
        hasError
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/15"
            : "border-gray-300 hover:border-[#1a9cc4] focus:border-[#012289] focus:ring-[#012289]/10"
    }`;

const labelClass = "mb-2 block text-sm font-semibold text-[#012289]";

function SectionHeading({ step, title, subtitle, id, hidden }) {
    return (
        <div className="mb-6 flex items-start gap-4">
            <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#012289] text-sm font-bold text-white"
            >
                {step}
            </span>
            <div>
                <h2 id={id} className="text-lg font-bold text-[#012289] sm:text-xl">
                    {title}
                </h2>
                {subtitle && <p className="mt-0.5 text-sm text-gray-600 sm:text-base">{subtitle}</p>}
            </div>
        </div>
    );
}

function Field({ id, label, error, children }) {
    return (
        <div>
            <label htmlFor={id} className={labelClass}>
                {label} <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            {children}
            {error && (
                <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

export default function LifeMutualFunds() {
    const formRef = useRef(null);
    const fileRef = useRef(null);

    const [products, setProducts] = useState([]);
    const [salutation, setSalutation] = useState("");
    const [fullName, setFullName] = useState("");
    const [birthday, setBirthday] = useState("");
    const [contact, setContact] = useState("");
    const [email, setEmail] = useState("");
    const [files, setFiles] = useState([]);
    const [agreed, setAgreed] = useState(false);
    const [errors, setErrors] = useState({});

    const [showCaptcha, setShowCaptcha] = useState(false);
    const [busy, setBusy] = useState(false);
    const [captchaError, setCaptchaError] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);

    const [salutationOpen, setSalutationOpen] = useState(false);
    const salutationRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (salutationRef.current && !salutationRef.current.contains(e.target)) {
                setSalutationOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Pre-check the product passed from the links page (?product=...)
    useEffect(() => {
        const p = new URLSearchParams(window.location.search).get("product");
        if (p && PRODUCTS.includes(p)) setProducts([p]);
    }, []);

    const today = new Date().toISOString().split("T")[0];

    const toggleProduct = (name) => {
        setProducts((prev) => (prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]));
        setErrors((e) => ({ ...e, products: undefined }));
    };

    const handleFiles = (list) => {
        if (!list) return;
        const incoming = Array.from(list);
        const tooBig = incoming.find((f) => f.size > MAX_FILE_MB * 1024 * 1024);
        if (tooBig) {
            setErrors((e) => ({ ...e, files: `${tooBig.name} is larger than ${MAX_FILE_MB}MB.` }));
        } else {
            setErrors((e) => ({ ...e, files: undefined }));
            setFiles((prev) => [...prev, ...incoming]);
        }
        if (fileRef.current) fileRef.current.value = "";
    };

    const validate = () => {
        const next = {};
        if (products.length === 0) next.products = "Select at least one product.";
        if (!salutation) next.salutation = "Please choose a salutation.";
        if (!fullName.trim()) next.fullName = "Full name is required.";
        if (!birthday) next.birthday = "Birthday is required.";
        else if (birthday > today) next.birthday = "Birthday can't be in the future.";
        const phone = contact.replace(/[\s-]/g, "");
        if (!phone) next.contact = "Contact number is required.";
        else if (!/^(\+63|0)?9\d{9}$/.test(phone)) next.contact = "Enter a valid PH mobile number, e.g. 0917 123 4567.";
        if (!email.trim()) next.email = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
        if (!agreed) next.agreed = "You must agree to the terms before submitting.";
        return next;
    };

    const reset = () => {
        setProducts([]);
        setSalutation("");
        setFullName("");
        setBirthday("");
        setContact("");
        setEmail("");
        setFiles([]);
        setAgreed(false);
        setErrors({});
        setCaptchaError("");
    };

    // Step 1: validate, then open the captcha
    const handleSubmit = (e) => {
        e.preventDefault();
        const next = validate();
        setErrors((prev) => ({ ...next, files: prev.files }));

        const firstInvalid = ["products", "salutation", "fullName", "birthday", "contact", "email", "agreed"].find(
            (k) => next[k]
        );

        if (firstInvalid) {
            const id = firstInvalid === "products" ? "product-0" : firstInvalid;
            document.getElementById(id)?.focus();
            return;
        }

        setCaptchaError("");
        setShowCaptcha(true);
    };

    // Step 2: captcha gives a token -> verify -> upload files + insert row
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
            const { error } = await submitLifeMutualFund(formData, files);

            if (error) {
                console.error(error.message, error.code, error.details, error.hint);
                setCaptchaError("Something went wrong. Please try again.");
                return;
            }

            await notifyAdmin(formData, "Life Insurance & Mutual Fund");

            reset();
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
        <section
            aria-labelledby="page-title"
            className="w-full bg-gradient-to-b from-[#f4f8fd] to-white py-10 lg:py-16"
        >
            <Container>
                {/* Page header (the page's only H1) */}
                <header className="mx-auto mb-8 max-w-3xl text-center lg:mb-12">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1a9cc4]">
                        Insurance &amp; Investments
                    </p>
                    <h1 id="page-title" className="text-3xl font-extrabold leading-tight text-[#012289] sm:text-4xl lg:text-5xl">
                        Apply for Life Insurance &amp; Mutual Funds
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                        Choose the plans you&apos;re interested in and share your details. A MAXIN advisor will
                        reach out to guide you through your options.
                    </p>
                </header>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-labelledby="page-title"
                    className={`${CARD_BG} mx-auto flex max-w-full flex-col gap-10`}
                >
                    {/* 1. Select Products */}
                    <fieldset aria-describedby={errors.products ? "products-error" : undefined}>
                        <legend className="sr-only">Select products</legend>
                        <SectionHeading
                            step="1"
                            id="products-heading"
                            title="Select Products"
                            subtitle="You can select multiple types of insurance."
                        />

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {PRODUCTS.map((name, i) => {
                                const checked = products.includes(name);
                                return (
                                    <label
                                        key={name}
                                        htmlFor={`product-${i}`}
                                        className={`flex cursor-pointer items-center gap-3 rounded border-1 px-4 py-4 transition focus-within:ring-4 focus-within:ring-[#012289]/10 ${
                                            checked
                                                ? "border-[#012289] bg-[#012289]/5"
                                                : errors.products
                                                ? "border-red-400 bg-white"
                                                : "border-gray-200 bg-white hover:border-[#1a9cc4]"
                                        }`}
                                    >
                                        <input
                                            id={`product-${i}`}
                                            name="products"
                                            value={name}
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleProduct(name)}
                                            className="h-5 w-5 shrink-0 cursor-pointer rounded accent-[#012289] focus:outline-none"
                                        />
                                        <span className="text-[15px] font-bold leading-snug text-[#012289] sm:text-base">
                                            {name}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>

                        {errors.products && (
                            <p id="products-error" role="alert" className="mt-3 text-sm text-red-600">
                                {errors.products}
                            </p>
                        )}
                    </fieldset>

                    {/* 2. Client Information */}
                    <div className="border-t border-gray-200 pt-10">
                        <SectionHeading
                            step="2"
                            id="client-heading"
                            title="Client Information"
                            subtitle="Tell us how we can reach you."
                        />

                        <div className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
                                <Field id="salutation" label="Salutation" error={errors.salutation}>
                                    <div className="relative" ref={salutationRef}>
                                        <button
                                            type="button"
                                            id="salutation"
                                            onClick={() => setSalutationOpen((prev) => !prev)}
                                            aria-haspopup="listbox"
                                            aria-expanded={salutationOpen}
                                            aria-invalid={!!errors.salutation}
                                            aria-describedby={errors.salutation ? "salutation-error" : undefined}
                                            className={`${inputClass(!!errors.salutation)} relative pr-10 text-left`}
                                        >
                                            <span className={salutation ? "text-gray-900" : "text-gray-400"}>
                                                {salutation || "Select…"}
                                            </span>
                                            <svg
                                                className={`pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#012289] transition-transform duration-200 ${
                                                    salutationOpen ? "rotate-180" : ""
                                                }`}
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                aria-hidden="true"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        {/* Keeps the value in FormData */}
                                        <input type="hidden" name="salutation" value={salutation} />

                                        <div
                                            role="listbox"
                                            className={`absolute z-20 mt-2 w-full origin-top overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-200 ease-out ${
                                                salutationOpen
                                                    ? "pointer-events-auto scale-y-100 opacity-100"
                                                    : "pointer-events-none scale-y-95 opacity-0"
                                            }`}
                                        >
                                            {SALUTATIONS.map((s) => (
                                                <div
                                                    key={s}
                                                    role="option"
                                                    aria-selected={salutation === s}
                                                    onClick={() => {
                                                        setSalutation(s);
                                                        setErrors((er) => ({ ...er, salutation: undefined }));
                                                        setSalutationOpen(false);
                                                    }}
                                                    className={`cursor-pointer px-5 py-3 text-sm transition-colors ${
                                                        salutation === s
                                                            ? "bg-[#012289]/5 font-medium text-[#012289]"
                                                            : "text-gray-700 hover:bg-gray-50"
                                                    }`}
                                                >
                                                    {s}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Field>

                                <Field id="fullName" label="Full Name" error={errors.fullName}>
                                    <input
                                        id="fullName"
                                        name="fullName"
                                        type="text"
                                        autoComplete="name"
                                        value={fullName}
                                        onChange={(e) => {
                                            setFullName(e.target.value);
                                            setErrors((er) => ({ ...er, fullName: undefined }));
                                        }}
                                        aria-invalid={!!errors.fullName}
                                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                                        placeholder="Juan Dela Cruz"
                                        className={inputClass(!!errors.fullName)}
                                    />
                                </Field>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field id="birthday" label="Birthday" error={errors.birthday}>
                                    <input
                                        id="birthday"
                                        name="birthday"
                                        type="date"
                                        max={today}
                                        autoComplete="bday"
                                        value={birthday}
                                        onChange={(e) => {
                                            setBirthday(e.target.value);
                                            setErrors((er) => ({ ...er, birthday: undefined }));
                                        }}
                                        aria-invalid={!!errors.birthday}
                                        aria-describedby={errors.birthday ? "birthday-error" : undefined}
                                        className={inputClass(!!errors.birthday)}
                                    />
                                </Field>

                                <Field id="contact" label="Contact Number" error={errors.contact}>
                                    <input
                                        id="contact"
                                        name="mobile"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        value={contact}
                                        onChange={(e) => {
                                            setContact(e.target.value);
                                            setErrors((er) => ({ ...er, contact: undefined }));
                                        }}
                                        aria-invalid={!!errors.contact}
                                        aria-describedby={errors.contact ? "contact-error" : undefined}
                                        placeholder="+63 917 123 4567"
                                        className={inputClass(!!errors.contact)}
                                    />
                                </Field>
                            </div>

                            {/* Email + Upload: one column on mobile, 2-column grid from sm up */}
                            <div className="grid items-start gap-5 sm:grid-cols-2">
                                <Field id="email" label="Email" error={errors.email}>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        inputMode="email"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setErrors((er) => ({ ...er, email: undefined }));
                                        }}
                                        aria-invalid={!!errors.email}
                                        aria-describedby={errors.email ? "email-error" : undefined}
                                        placeholder="you@example.com"
                                        className={inputClass(!!errors.email)}
                                    />
                                </Field>

                                {/* Upload */}
                                <div>
                                    <span className={labelClass}>
                                        Supporting Documents <span className="font-normal text-gray-500">(optional)</span>
                                    </span>

                                    <label
                                        htmlFor="files"
                                        className={`flex cursor-pointer flex-col items-left justify-center rounded-md border border-dashed bg-[#f4f8fd] px-4 py-1.5  text-left transition-colors focus-within:ring-4 focus-within:ring-[#012289]/10  hover:bg-[#eaf2fb] ${
                                            errors.files ? "border-red-500" : "border-[#1a9cc4]/50"
                                        }`}
                                    >
                                        
                                        <span className="text-xs font-semibold text-[#012289]">Click to upload files</span>
                                        <span className="mt-1 text-xs text-gray-500">
                                            PDF, JPG or PNG, up to {MAX_FILE_MB}MB each
                                        </span>
                                        <input
                                            ref={fileRef}
                                            id="files"
                                            type="file"
                                            multiple
                                            accept=".pdf,.jpg,.jpeg,.png"
                                            onChange={(e) => handleFiles(e.target.files)}
                                            aria-describedby={errors.files ? "files-error" : undefined}
                                            className="sr-only"
                                        />
                                    </label>

                                    {errors.files && (
                                        <p id="files-error" role="alert" className="mt-1.5 text-sm text-red-600">
                                            {errors.files}
                                        </p>
                                    )}

                                    {files.length > 0 && (
                                        <ul className="mt-3 space-y-2">
                                            {files.map((f, i) => (
                                                <li
                                                    key={`${f.name}-${i}`}
                                                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700"
                                                >
                                                    <span className="truncate">{f.name}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                                                        aria-label={`Remove ${f.name}`}
                                                        className="shrink-0 rounded px-2 py-1 text-red-600 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                                                    >
                                                        Remove
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>

                            {/* Terms & Conditions */}
                            <div className="rounded-2xl bg-[#f4f8fd] p-4 sm:p-5">
                                <label
                                    htmlFor="agreed"
                                    className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-600 md:text-sm"
                                >
                                    <input
                                        id="agreed"
                                        name="agreed"
                                        type="checkbox"
                                        checked={agreed}
                                        onChange={(e) => {
                                            setAgreed(e.target.checked);
                                            setErrors((er) => ({ ...er, agreed: undefined }));
                                        }}
                                        aria-invalid={!!errors.agreed}
                                        aria-describedby={errors.agreed ? "agreed-error" : undefined}
                                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-gray-400 accent-[#012289] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#012289]/40"
                                    />
                                    <span className="block space-y-3">
                                        <span className="block">
                                            By clicking the Submit button, I acknowledge that I have read and agree to the
                                            collection and use of my personal data by MAXIN, as outlined in their{" "}
                                            <Link
                                                href="/privacy-policy"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => {
                                                    setAgreed(true);
                                                    setErrors((er) => ({ ...er, agreed: undefined }));
                                                }}
                                                className="font-medium text-[#1d688b] underline hover:text-[#012289]"
                                            >
                                                Privacy Policy
                                            </Link>
                                            .
                                        </span>
                                        <span className="block">
                                            I consent to receive promotional messages, including SMS, emails, or phone
                                            calls, from MAXIN, its affiliates, and subsidiaries, as well as any
                                            authorized third-party service providers acting on behalf of MAXIN, in line
                                            with the purposes for which my information was collected.
                                        </span>
                                    </span>
                                </label>

                                {errors.agreed && (
                                    <p id="agreed-error" role="alert" className="mt-2 text-sm text-red-600">
                                        {errors.agreed}
                                    </p>
                                )}
                            </div>

                            {/* Submit */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={busy}
                                    aria-busy={busy}
                                    className="w-full rounded-xl bg-[#012289] px-12 py-4 text-base font-bold text-white shadow-md shadow-[#012289]/20 transition hover:bg-[#1a9cc4] hover:shadow-lg active:scale-[0.99] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1a9cc4]/40 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {busy ? "Submitting…" : "Submit Application"}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </Container>
        </section>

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