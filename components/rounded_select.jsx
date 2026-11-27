"use client";

import { useEffect, useRef, useState } from "react";

const buttonClass =
  "relative w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 pr-9 text-left text-sm transition-colors focus:border-[#1a9cc4] focus:outline-none focus:ring-2 focus:ring-[#1a9cc4]/30";

export default function RoundedSelect({
  id,
  name,
  options,
  value,
  onChange,
  placeholder = "Select",
  required = false,
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggle = () => {
    setOpen((prev) => !prev);
    setActiveIndex(options.indexOf(value));
  };

  const select = (opt) => {
    onChange(opt);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(Math.max(options.indexOf(value), 0));
      } else {
        setActiveIndex((i) => Math.min(i + 1, options.length - 1));
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (open) setActiveIndex((i) => Math.max(i - 1, 0));
      return;
    }

    if ((e.key === "Enter" || e.key === " ") && open && activeIndex >= 0) {
      e.preventDefault();
      select(options[activeIndex]);
    }
  };

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        id={id}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={open && activeIndex >= 0 ? `${id}-opt-${activeIndex}` : undefined}
        className={`${buttonClass} ${open ? "border-[#1a9cc4] ring-2 ring-[#1a9cc4]/30" : ""}`}
      >
        <span className={value ? "text-gray-900" : "text-gray-400"}>
          {value || placeholder}
        </span>
        <svg
          className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#012289] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Hidden input keeps native "required" validation and the FormData value */}
      <input
        type="text"
        name={name}
        required={required}
        value={value}
        onChange={() => {}}
        className="pointer-events-none absolute inset-0 -z-10 opacity-0"
        tabIndex={-1}
        aria-hidden="true"
      />

      <div
        id={`${id}-listbox`}
        role="listbox"
        className={`absolute z-20 mt-2 w-full origin-top overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-200 ease-out ${
          open
            ? "pointer-events-auto scale-y-100 opacity-100"
            : "pointer-events-none scale-y-95 opacity-0"
        }`}
      >
        {options.map((opt, i) => (
          <div
            key={opt}
            id={`${id}-opt-${i}`}
            role="option"
            aria-selected={value === opt}
            onClick={() => select(opt)}
            onMouseEnter={() => setActiveIndex(i)}
            className={`cursor-pointer px-4 py-2.5 text-sm transition-colors ${
              value === opt
                ? "bg-[#012289]/5 font-medium text-[#012289]"
                : i === activeIndex
                ? "bg-gray-50 text-gray-700"
                : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
}