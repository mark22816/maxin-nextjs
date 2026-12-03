"use client";
import { usePathname } from "next/navigation";

// Renders its children everywhere except on /PAGES/admin and its sub-pages (including login)
export default function HideOnAdmin({ children }) {
  const pathname = usePathname();
  if (pathname.startsWith("/PAGES/admin")) return null;
  return children;
}