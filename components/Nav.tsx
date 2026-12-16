"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import posthog from "posthog-js";

const links = [
  { href: "/what-we-build", label: "What We Build" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", isOpen);
    return () => document.body.classList.remove("nav-open");
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (label: string) => {
    posthog.capture("nav_link_clicked", { page: label });
    setIsOpen(false);
  };

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="wrap site-header__inner">
        <Link href="/" className="brand" aria-label="Prestron — Home">
          <Image src="/prestron-mark.png" alt="" width={20} height={22} priority />
          <span className="brand__word">Prestron</span>
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{isOpen ? "Close" : "Menu"}</span>
          <span className="nav-toggle__icon" aria-hidden="true" />
        </button>
        <nav id="main-nav" className="main-nav" aria-label="Main">
          <ul className="main-nav__list">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-quiet"
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => handleNavClick(link.label)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
