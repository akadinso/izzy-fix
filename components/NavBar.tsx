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
  className,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative text-sm font-medium transition-colors group",
        isActive ? "text-primary" : "text-foreground hover:text-primary",
        className,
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
      )}
    >
      Get a Quote{mobile ? null : <ArrowUpRight className="h-3.5 w-3.5" />}
    </Link>
  );
}

function ContactItem({
  icon: Icon,
  label,
  href,
}: {
  icon: React.ElementType;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-border/50 bg-background/40 text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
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
      <motion.header
        initial={false}
        animate={{ y: isHeaderHidden ? -100 : 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 300 }}
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-background/70 backdrop-blur border-b border-border/50",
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
              className="fixed inset-0 z-[60] bg-background/98 backdrop-blur-xl"
              onClick={closeMobile}
            >
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed inset-y-0 right-0 z-[60] w-full max-w-md bg-background border-l border-border/60 shadow-2xl flex flex-col"
              >
                <div className="flex items-center justify-between px-6 py-5 border-b border-border/60">
                  <Brand />
                  <button
                    className="p-2 text-foreground hover:text-primary transition-colors"
                    onClick={closeMobile}
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-6">
                  <nav className="space-y-1">
                    {NAV_LINKS.map((link) => (
                      <NavLink
                        key={link.label}
                        href={link.href}
                        label={link.label}
                        isActive={isActive(link.href)}
                        onClick={closeMobile}
                        className={cn(
                          "block w-full px-4 py-3 rounded-xl text-base",
                          isActive(link.href)
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-foreground hover:bg-accent/50 hover:text-primary",
                        )}
                      />
                    ))}
                  </nav>

                  <div className="my-6 pt-4 space-y-3">
                    <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Contact
                    </h2>
                    <ContactItem
                      icon={Phone}
                      label={PHONE}
                      href={`tel:${PHONE}`}
                    />
                    <ContactItem
                      icon={Mail}
                      label={EMAIL}
                      href={`mailto:${EMAIL}`}
                    />
                    <ContactItem
                      icon={MapPin}
                      label={ADDRESS}
                      href="https://maps.google.com/?q=Shop%2014,%20Katlehong%20Mall,%20Katlehong,%201431,%20Gauteng"
                    />
                  </div>

                  <QuoteButton mobile className="mt-6" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
