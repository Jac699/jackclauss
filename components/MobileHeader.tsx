"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { galleries, siteName } from "@/lib/galleries";

// Phone navigation: name on the left, "Menu" on the right.
// The menu is a grey panel that slides down from the top and pushes the page down.
export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    ...galleries.map((g) => ({ href: `/work/${g.slug}`, label: g.label })),
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className={`mobileHeader${open ? " isOpen" : ""}`}>
      <div className="mobilePanel" inert={!open}>
        <nav id="mobile-menu" className="mobileMenu" aria-label="Site">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`mobileLink${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={close}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mobileBar">
        <Link href="/" className="brandLink mobileBrand" onClick={close}>
          {siteName}
        </Link>

        <button
          type="button"
          className="menuToggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </div>
  );
}
