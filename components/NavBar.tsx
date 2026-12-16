"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import {
  Menu as DropdownMenu,
  MenuItem,
  HoveredLink,
} from "@/components/ui/navbar-menu";

const services = [
  { label: "Screen Replacement", href: "/repair" },
  { label: "Battery Replacement", href: "/repair" },
  { label: "Water Damage", href: "/repair" },
  { label: "Micro-soldering", href: "/repair" },
  { label: "Data Recovery", href: "/repair" },
  { label: "Free Diagnostic", href: "/contact" },
];

const devices = [
  { label: "iPhone", href: "/repair" },
  { label: "Samsung", href: "/repair" },
  { label: "iPad", href: "/repair" },
  { label: "MacBook", href: "/repair" },
  { label: "Android Phones", href: "/repair" },
  { label: "Gaming Consoles", href: "/repair" },
];

export const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white/80 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 hover:opacity-80 transition-opacity"
        >
          <Image
            src="/logo.png"
            alt="Izzy IFix Tech"
            width={48}
            height={48}
            className="h-10 w-10"
          />
          <span className="hidden sm:inline">Izzy IFix Tech</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive("/")
                ? "text-primary bg-primary/10"
                : "text-slate-700 hover:text-primary hover:bg-slate-50"
            }`}
          >
            Home
          </Link>

          <DropdownMenu setActive={setActiveDropdown}>
            <MenuItem
              setActive={setActiveDropdown}
              active={activeDropdown}
              item="Services"
            >
              <div className="flex flex-col space-y-1 text-sm p-4 min-w-[200px]">
                {services.map((s) => (
                  <HoveredLink
                    key={s.label}
                    href={s.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                      isActive(s.href)
                        ? "text-primary bg-primary/10"
                        : "text-slate-700 hover:text-primary hover:bg-slate-50"
                    }`}
                  >
                    {s.label}
                  </HoveredLink>
                ))}
              </div>
            </MenuItem>

            <MenuItem
              setActive={setActiveDropdown}
              active={activeDropdown}
              item="Devices"
            >
              <div className="grid grid-cols-2 gap-1 p-4 min-w-[280px]">
                {devices.map((d) => (
                  <HoveredLink
                    key={d.label}
                    href={d.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                      isActive(d.href)
                        ? "text-primary bg-primary/10"
                        : "text-slate-700 hover:text-primary hover:bg-slate-50"
                    }`}
                  >
                    {d.label}
                  </HoveredLink>
                ))}
              </div>
            </MenuItem>

            <Link
              href="/projects"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/projects")
                  ? "text-primary bg-primary/10"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              }`}
            >
              Projects
            </Link>
            <Link
              href="/repair"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/repair")
                  ? "text-primary bg-primary/10"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              }`}
            >
              Repair
            </Link>
          </DropdownMenu>
        </nav>

        <div className="md:hidden flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Get a Quote
          </Link>
          <button
            className="text-slate-600 hover:text-slate-900 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col px-4 py-4 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/")
                  ? "text-primary bg-primary/10"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              }`}
            >
              Home
            </Link>
            <div className="px-3 py-1">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Services
              </span>
            </div>
            {services.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                onClick={() => setMobileOpen(false)}
                className={`pl-6 pr-3 py-2 text-sm transition ${
                  isActive(s.href)
                    ? "text-primary bg-primary/10"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                }`}
              >
                {s.label}
              </Link>
            ))}
            <div className="px-3 py-1 mt-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Devices
              </span>
            </div>
            {devices.map((d) => (
              <Link
                key={d.label}
                href={d.href}
                onClick={() => setMobileOpen(false)}
                className={`pl-6 pr-3 py-2 text-sm transition ${
                  isActive(d.href)
                    ? "text-primary bg-primary/10"
                    : "text-slate-700 hover:text-primary hover:bg-slate-50"
                }`}
              >
                {d.label}
              </Link>
            ))}
            <Link
              href="/projects"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/projects")
                  ? "text-primary bg-primary/10"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              }`}
            >
              Projects
            </Link>
            <Link
              href="/repair"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/repair")
                  ? "text-primary bg-primary/10"
                  : "text-slate-700 hover:text-primary hover:bg-slate-50"
              }`}
            >
              Repair
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
