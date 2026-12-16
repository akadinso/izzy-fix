"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Repair", href: "/repair" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const PHONE = "0763690548";
const PHONE_DISPLAY = "076 369 0548";
const EMAIL = "Izzymbookings@gmail.com";
const ADDRESS = "Shop 14, Katlehong Mall, Katlehong, 1431, Gauteng";
const MAP_URL = `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`;

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const CONTACTS = [
  { icon: Phone, label: PHONE_DISPLAY, href: `tel:${PHONE}` },
  { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MapPin, label: ADDRESS, href: MAP_URL },
];

function Brand({ onClick }: { onClick: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("flex min-w-0 items-center gap-2.5 rounded-full", FOCUS)}
    >
      <Image
        src="/logo.png"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 rounded-full"
        priority
      />
      <span className="truncate font-heading text-lg font-bold tracking-tight">
        Izzy IFix Tech
      </span>
    </Link>
  );
}

export function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  // Close the menu on any route change, including the browser's back button.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 10);
    setHidden(y > previous && y > 100);
  });

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const close = () => setOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      {/* Outside the header: a transformed parent would trap a fixed element. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        onFocusCapture={() => setHidden(false)}
        className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6"
      >
        <div
          className={cn(
            "relative mx-auto flex h-16 items-center justify-between gap-3 rounded-full border pl-3 pr-2 backdrop-blur-xl transition-all duration-300",
            scrolled || open
              ? "max-w-5xl border-border bg-background/90 shadow-[0_12px_40px_-12px_rgba(34,211,238,0.3)]"
              : "max-w-7xl border-border/50 bg-background/60",
          )}
        >
          <Brand onClick={close} />

          <nav
            aria-label="Main"
            onMouseLeave={() => setHovered(null)}
            className="hidden items-center lg:flex"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onMouseEnter={() => setHovered(href)}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive(href)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                  FOCUS,
                )}
              >
                {hovered === href && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-accent/60"
                  />
                )}
                <span className="relative">{label}</span>
                {isActive(href) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-primary shadow-[0_0_10px_rgba(34,211,238,0.9)]"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className={cn(
                "flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-border text-sm font-medium transition-colors hover:border-primary/60 hover:text-primary xl:px-4",
                FOCUS,
              )}
            >
              <Phone className="h-4 w-4" />
              <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
            </a>

            <Link
              href="/contact"
              className={cn(
                "group hidden h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[0_0_28px_rgba(34,211,238,0.55)] sm:inline-flex",
                FOCUS,
              )}
            >
              Get a quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full hover:bg-accent/60 lg:hidden",
                FOCUS,
              )}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-3 top-full mt-2 max-h-[calc(100dvh-6rem)] origin-top overflow-y-auto rounded-3xl border border-border bg-background p-3 shadow-2xl sm:inset-x-6 lg:hidden"
            >
              <nav aria-label="Mobile">
                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={close}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={cn(
                      "block rounded-2xl px-4 py-3 font-heading text-2xl font-semibold transition-colors",
                      isActive(href)
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-accent/60",
                      FOCUS,
                    )}
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              <div className="mt-3 border-t border-border pt-3">
                {CONTACTS.map(({ icon: Icon, label, href }) => (
                  <a
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-start gap-3 rounded-2xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                      FOCUS,
                    )}
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="min-w-0 break-words">{label}</span>
                  </a>
                ))}
                <Link
                  href="/contact"
                  onClick={close}
                  className={cn(
                    "mt-3 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground",
                    FOCUS,
                  )}
                >
                  Get a quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  );
}
