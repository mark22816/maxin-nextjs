"use client";

import { useState, useEffect, useRef } from 'react';
import Image from "next/image";
import Container from "../Layout/container";
import CaptchaModal from "../components/capcha";
import { submitMessageUs } from "../lib/submitInsuranceform";
import SuccessModal from "../components/success_message";

const purposeOptions = [
  'General Inquiry',
  'Product Information',
  'Claims Assistance',
  'Partnership Opportunity',
  'Complaint',
  'Others',
];

const inputClass =
  'w-full bg-[#ebebeb] text-gray-700 text-sm placeholder:text-gray-500 rounded-full px-5 py-3 outline-none border border-transparent transition-all duration-200 focus:border-[#012289] focus:ring-2 focus:ring-[#012289]/20';

const emptyForm = {
  name: '',
  email: '',
  contact: '',
  purpose: '',
  summary: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [captchaError, setCaptchaError] = useState('');
  const [captchaAttempt, setCaptchaAttempt] = useState(0);

  const [purposeOpen, setPurposeOpen] = useState(false);
  const purposeRef = useRef(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Form passes native validation -> open the captcha
  const handleSubmit = (e) => {
    e.preventDefault();
    setCaptchaError('');
    setShowCaptcha(true);
  };

  // Captcha passed -> insert into Supabase
  const handleToken = async (token) => {
    if (submitting) return;

    setSubmitting(true);
    setCaptchaError('');

    const fd = new FormData();
    fd.set("fullName", formData.name);
    fd.set("email", formData.email);
    fd.set("contactNumber", formData.contact);
    fd.set("purpose", formData.purpose);
    fd.set("summary", formData.summary);

    const { error } = await submitMessageUs(fd);

    if (error) {
      console.error(error.message);
      setCaptchaError('Something went wrong. Please try again.');
      // Tokens are single-use, so remount the modal for a fresh widget
      setCaptchaAttempt((n) => n + 1);
    } else {
      setFormData(emptyForm);
      setShowCaptcha(false);
      setShowSuccess(true);
    }

    setSubmitting(false);
  };

  // Close purpose dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (purposeRef.current && !purposeRef.current.contains(e.target)) {
        setPurposeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <section className="w-full py-12 md:py-20 bg-[#f8fcff]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
            {/* Left: Image */}
            <div className="relative w-full h-56 sm:h-72  rounded lg:h-[420px] overflow-hidden self-center">
             <Image
             src="/images/contact.jpg"
             alt="Machica Group MAXIN"
               fill
                 sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
              />
               </div>

            {/* Right: Text + Form */}
            <div>
              {/* Heading */}
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#012289] text-center uppercase tracking-wide">
                Send us a message
              </h2>

              {/* Double divider */}
              <div className="flex items-center justify-center gap-1 mt-3 mb-6">
                <span className="w-10 h-px bg-gray-800"></span>
                <span className="w-10 h-px bg-gray-800"></span>
              </div>

              {/* MAXIN text */}
              <p className="text-[#14678d] text-sm sm:text-base leading-relaxed mb-6">
                MAXIN Insurance Agency, a member of Machica Group, has brought local expertise in insurance and investments to Filipinos since 1999.
                We are committed to giving Filipinos reliable protection and sound financial solutions, 
                from choosing the right plan to assisting with claims.
                <br />
                Reach out to us today and let our team guide you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Row 1: Name / Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Row 2: Contact / Purpose */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="contact"
                    name="contact"
                    type="tel"
                    required
                    placeholder="Contact Number *"
                    value={formData.contact}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  {/* Purpose - custom dropdown */}
                  <div className="relative" ref={purposeRef}>
                    <div
                      className={`relative bg-[#ebebeb] rounded-full px-5 py-3 text-sm cursor-pointer select-none
                      border transition-all duration-200
                      ${purposeOpen ? 'border-[#012289] ring-2 ring-[#012289]/20' : 'border-transparent'}`}
                      onClick={() => setPurposeOpen((prev) => !prev)}
                    >
                      <span className={`block pr-8 truncate min-h-[20px] ${formData.purpose ? 'text-gray-700' : 'text-gray-500'}`}>
                        {formData.purpose || 'Select a purpose *'}
                      </span>
                      <svg
                        className={`absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#012289]
                        pointer-events-none transition-transform duration-200 ease-out
                        ${purposeOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                      </svg>
                      {/* Hidden input so native form validation still enforces "required" */}
                      <input
                        type="text"
                        required
                        value={formData.purpose}
                        onChange={() => {}}
                        className="absolute inset-0 opacity-0 pointer-events-none -z-10"
                        tabIndex={-1}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Options panel */}
                    <div
                      className={`absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-2xl
                      shadow-lg overflow-hidden origin-top transition-all duration-200 ease-out
                      ${purposeOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'}`}
                    >
                      {purposeOptions.map((opt) => (
                        <div
                          key={opt}
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, purpose: opt }));
                            setPurposeOpen(false);
                          }}
                          className={`flex items-center justify-between px-5 py-3 text-sm cursor-pointer
                          transition-colors duration-150
                          ${formData.purpose === opt
                            ? 'bg-[#012289]/5 text-[#012289] font-medium'
                            : 'text-gray-700 hover:bg-gray-50'}`}
                        >
                          {opt}
                          {formData.purpose === opt && (
                            <svg className="w-4 h-4 text-[#012289]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Summary of concern */}
                <textarea
                  id="summary"
                  name="summary"
                  required
                  rows={6}
                  placeholder="Summary of concern *"
                  value={formData.summary}
                  onChange={handleChange}
                  className="w-full bg-[#ebebeb] text-gray-700 text-sm placeholder:text-gray-500 rounded-3xl px-5 py-4 outline-none border border-transparent resize-y transition-all duration-200 focus:border-[#012289] focus:ring-2 focus:ring-[#012289]/20"
                />

                {/* Submit */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#002288] hover:bg-[#1a9cc4] text-white rounded-full px-6 py-2.5 font-bold text-sm transition-all duration-300 hover:scale-105"
                  >
                    Send Request
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {showCaptcha && (
        <CaptchaModal
          key={captchaAttempt}
          onToken={handleToken}
          onClose={() => setShowCaptcha(false)}
          busy={submitting}
          error={captchaError}
        />
      )}

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </>
  );
}