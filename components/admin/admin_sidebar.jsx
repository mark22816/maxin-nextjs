"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const LINKS = [
  { label: "Quote Requests", href: "/page/admin" },
  { label: "Messages", href: "/page/admin/messages" },
  { label: "Appointments", href: "/page/admin/appointments" },
  { label: "Job Postings", href: "/page/admin/job-posting" },
];

// Links row shown under the top bar on phones and tablets
export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-2 overflow-x-auto border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
      {LINKS.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium first:ml-auto last:mr-auto ${
            pathname === href ? "bg-[#012289] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default function AdminSidebar({ onSignOut }) {
  const pathname = usePathname();
  return (
    <aside className="hidden flex-col bg-gradient-to-b from-[#012289] to-[#14678d] px-4 py-7 text-white lg:flex">
      <div className="flex items-center justify-center gap-2 px-3 pb-6 text-xl font-bold tracking-wide">
        <Image
          src="/images/MAXIN.png"
          alt="Maxin Logo"
          width={150}
          height={1}
          priority
          className="brightness-0 invert"
        />
       
      </div>

      <nav className="space-y-1">
        {LINKS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className={`block rounded-xl px-4 py-3 text-[15px] ${
              pathname === href ? "bg-white/15 font-semibold" : "text-white/80 hover:bg-white/10"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        onClick={onSignOut}
        className="mt-auto rounded-xl px-4 py-3 text-center border border-white text-[15px] text-white hover:bg-white/10"
      >
        Sign out
      </button>
    </aside>
  );
}