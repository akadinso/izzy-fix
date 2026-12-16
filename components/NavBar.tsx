"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Menu, X, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Repair", href: "/repair" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const PHONE = "0763690548";
const EMAIL = "Izzymbookings@gmail.com";
const ADDRESS = "Shop 14, Katlehong Mall, Katlehong, 1431, Gauteng";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image
        src="/logo.png"
        alt="Izzy IFix Tech"
        width={40}
        height={40}
        className="h-10 w-10 rounded-xl drop-shadow-[0_0_10px_rgba(34,211,238,0.2)]"
        priority
      />
      <span className="font-heading text-xl font-bold tracking-tight hidden sm:inline">
        Izzy IFix Tech
      </span>
    </Link>
  );
}

function NavLink({
  href,
  label,
  isActive,
  onClick,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative text-sm font-medium transition-colors group",
        isActive ? "text-primary" : "text-foreground hover:text-primary",
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
      {isActive && (
        <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 h-[2px] w-4 rounded-full bg-primary" />
      )}
    </Link>
  );
}

function QuoteButton({ mobile, className }: { mobile?: boolean; className?: string }) {
  return (
    <Link
      href="/contact"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
        "shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all",
        "hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-0.5",
        mobile && "w-full px-5 py-3",
        className,
      )}
    >
      Get a Quote{mobile ? null : <ArrowUpRight className="h-3.5 w-3.5" />}
    </Link>
  );
}

function ContactChip({
  icon,
  label,
  href,
}: {
  icon: React.ElementType;
  label: string;
  href: string;
}) {
  const Icon = icon;
  return (
    <a
      href={href}
      className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border/50 bg-background/40 text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
    >
      <Icon className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}

export function NavBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 10);
    if (y > lastScrollY.current && y > 60) {
      setIsHeaderHidden(true);
    } else {
      setIsHeaderHidden(false);
    }
    lastScrollY.current = y;
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  const toggleMobile = () => setMobileOpen((p) => !p);
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* Topbar: contact details above the navbar */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-[50] px-4 sm:px-6 lg:px-8 py-2",
          scrolled || isHeaderHidden ? "hidden" : "flex items-center justify-between gap-4 text-[11px] font-medium",
          "transition-opacity duration-300",
        )}
      >
        <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
          <Phone className="h-3.5 w-3.5" />
          <a href={`tel:${PHONE}`} className="hover:text-primary transition-colors whitespace-nowrap">
            {PHONE}
          </a>
          <span className="h-3 w-px bg-border/50 mx-1" />
          <a href={`mailto:${EMAIL}`} className="hover:text-primary transition-colors whitespace-nowrap">
            {EMAIL}
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="whitespace-normal max-w-xs">{ADDRESS}</span>
        </div>
      </div>

      <motion.header
        initial={false}
        animate={{ y: isHeaderHidden ? -100 : 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 300 }}
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-background/60 backdrop-blur border-b border-border/50",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Brand />

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                href={link.href}
                label={link.label}
                isActive={isActive(link.href)}
              />
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <QuoteButton mobile={false} />
          </div>

          <button
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={toggleMobile}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl"
              onClick={closeMobile}
            >
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-background border-l border-border/50 shadow-2xl flex flex-col"
              >
                <div className="flex items-center justify-between px-6 py-5 border-b border-border/50">
                  <Brand />
                  <button
                    className="p-2 text-foreground hover:text-primary transition-colors"
                    onClick={closeMobile}
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <nav className="space-y-1.5">
                    {NAV_LINKS.map((link) => (
                      <NavLink
                        key={link.label}
                        href={link.href}
                        label={link.label}
                        isActive={isActive(link.href)}
                        onClick={closeMobile}
                      />
                    ))}
                  </nav>

                  <div className="my-6 space-y-3">
                    <ContactChip
                      icon={Phone}
                      label={PHONE}
                      href={`tel:${PHONE}`}
                    />
                    <ContactChip
                      icon={Mail}
                      label={EMAIL}
                      href={`mailto:${EMAIL}`}
                    />
                    <span className="text-[11px] text-muted-foreground">
                      {ADDRESS}
                    </span>
                  </div>

                  <QuoteButton mobile className="mt-4" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
