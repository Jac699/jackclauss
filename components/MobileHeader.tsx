"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { galleries, siteName } from "@/lib/galleries";

// Phone navigation: name on the left, menu button on the right,
// and a full-screen menu that always fits every link.
export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // While the menu is open: no page scrolling behind it, Escape closes it.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = [
    { href: "/", label: "Home" },
    ...galleries.map((g) => ({ href: `/work/${g.slug}`, label: g.label })),
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className={`mobileHeader${open ? " isOpen" : ""}`}>
      <div className="mobileBar">
        <Link href="/" className="brandLink mobileBrand" onClick={close}>
          {siteName}
        </Link>

        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burgerLine" />
          <span className="burgerLine" />
          <span className="burgerLine" />
        </button>
      </div>

      <nav id="mobile-menu" className="mobileMenu" aria-label="Site" hidden={!open}>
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
  );
}
