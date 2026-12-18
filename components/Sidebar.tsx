"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { galleries, siteName } from "@/lib/galleries";

// Desktop navigation (hidden on phones; see MobileHeader).
export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="brandLink">
        {siteName}
      </Link>

      <nav className="nav" aria-label="Work">
        {galleries.map((g) => {
          const href = `/work/${g.slug}`;
          const active = pathname === href;
          return (
            <Link
              key={g.slug}
              href={href}
              className={`navLink${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              {g.label}
            </Link>
          );
        })}
      </nav>

      <div className="sidebarFooter">
        <Link
          href="/contact"
          className={`navLink${pathname === "/contact" ? " active" : ""}`}
          aria-current={pathname === "/contact" ? "page" : undefined}
        >
          Contact
        </Link>
      </div>
    </aside>
  );
}
