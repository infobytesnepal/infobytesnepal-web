"use client";

// Prefetches on hover, focus, or touch rather than on sight. See intent-link.tsx.
import Link from "./intent-link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import CmsImage from "./cms-image";
import GetStartedButton from "./get-started-button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Our Products" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ logoUrl }: { logoUrl: string }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      if (currentY < 24) {
        setHidden(false);
      } else if (Math.abs(delta) > 6) {
        setHidden(delta > 0);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const collapsed = hidden && !open;

  /*
    The header hide-on-scroll and the mobile menu were animated with an
    animation library. Both are a transform plus an opacity fade, which CSS does
    natively — and because the navbar renders on every page, importing that
    library for them put it in the critical path of the entire site.
  */
  return (
    <header
      className={`page-x fixed inset-x-0 top-0 z-50 border-b border-primary-blue/10 bg-white py-2 transition-transform duration-300 ease-out ${
        collapsed ? "-translate-y-[115%]" : "translate-y-0"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="focus-ring flex shrink-0 items-center rounded-lg" aria-label="Infobytes Nepal home">
          <CmsImage src={logoUrl} alt="Infobytes Nepal logo" width={178} height={54} className="h-12 w-auto object-contain" eager />
        </Link>
        {/* Eight links do not fit a tablet; below 1100px they are in the menu button. */}
        <div className="hidden items-center gap-4 whitespace-nowrap min-[1100px]:flex xl:gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-deep-navy/82 transition hover:text-primary-blue"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-primary-green transition-transform duration-150 group-hover:scale-x-100" />
            </Link>
          ))}
          <GetStartedButton className="!px-4 !py-2" />
        </div>
        <button
          type="button"
          className="focus-ring rounded-lg border border-primary-blue/15 p-2 text-deep-navy min-[1100px]:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {/*
        Kept mounted rather than conditionally rendered so it can animate closed
        as well as open. `inert` takes it out of the tab order and the
        accessibility tree while hidden, which a CSS-only fade would otherwise
        leave reachable by keyboard. Absolutely positioned so the hidden menu
        takes no layout space — in flow it stretched the header's white,
        blurred background over half the viewport even while invisible.
      */}
      <div
        inert={!open}
        className={`page-x absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] origin-top overflow-y-auto border-t border-primary-blue/10 bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-[transform,opacity,visibility] duration-200 ease-out min-[1100px]:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-deep-navy hover:bg-soft-blue"
                >
                  {link.label}
                </Link>
              ))}
              <GetStartedButton className="mt-2 w-full" />
        </div>
      </div>
    </header>
  );
}
