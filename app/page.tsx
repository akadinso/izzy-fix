import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import {
  Smartphone,
  Tablet,
  Laptop,
  ShieldCheck,
  Clock,
  Wrench,
  BatteryCharging,
  Droplets,
  Cpu,
  Star,
  MapPin,
} from "lucide-react";
import FeaturesSection from "@/components/FeaturesSection";

const services = [
  {
    icon: Smartphone,
    title: "Screen Replacement",
    desc: "Cracked or dead pixels? OEM-grade displays restored in under an hour.",
  },
  {
    icon: BatteryCharging,
    title: "Battery Swap",
    desc: "Genuine cells with health diagnostics and 90-day warranty.",
  },
  {
    icon: Droplets,
    title: "Water Damage",
    desc: "Ultrasonic cleaning & micro-soldering to revive drowned devices.",
  },
  {
    icon: Cpu,
    title: "Board Repair",
    desc: "Chip-level micro-soldering by certified technicians.",
  },
  {
    icon: Tablet,
    title: "Tablet Fix",
    desc: "iPad & Android tablets — glass, battery, charging port.",
  },
  {
    icon: Laptop,
    title: "Laptop Care",
    desc: "Keyboard, screen, hinge and SSD upgrades for Mac & PC.",
  },
];

const stats = [
  { value: "12k+", label: "Devices Repaired" },
  { value: "98%", label: "Success Rate" },
  { value: "45 min", label: "Avg. Turnaround" },
  { value: "12 mo", label: "Warranty" },
];

const steps = [
  {
    n: "01",
    title: "Diagnose",
    desc: "Free 15-point diagnostic with transparent quote.",
  },
  {
    n: "02",
    title: "Repair",
    desc: "Certified techs use genuine parts and ESD-safe benches.",
  },
  {
    n: "03",
    title: "Test",
    desc: "Stress, battery & display calibration before handover.",
  },
  { n: "04", title: "Warranty", desc: "12-month coverage on parts and labor." },
];

const reviews = [
  {
    name: "Thandiwe M.",
    location: "Durban, KZN",
    text: "Siyabonga! My iPhone screen was cracked and they fixed it in 40 minutes. It looks brand new. Ngiyabonga kakhulu!",
    rating: 5,
    lang: "zu",
  },
  {
    name: "Sipho D.",
    location: "Katlehong, GP",
    text: "Amazing service. Saved my water-damaged Samsung — honest pricing, no upsell. I'd recommend them to anyone.",
    rating: 5,
    lang: "en",
  },
  {
    name: "Nomsa K.",
    location: "Cape Town, WC",
    text: "Yebo, these folks are the real deal. My MacBook battery was dead, now it lasts all day. Fast and professional.",
    rating: 5,
    lang: "zu",
  },
  {
    name: "Bongani L.",
    location: "Pretoria, GP",
    text: "Brought my iPad that Apple said was unrepairable. Micro-soldering fixed it. Truly incredible work.",
    rating: 5,
    lang: "en",
  },
  {
    name: "Zanele N.",
    location: "Durban, KZN",
    text: "Quick turnaround and genuine parts. My phone is back to life — ngiyabonga Izzy IFix Tech!",
    rating: 5,
    lang: "zu",
  },
  {
    name: "Lerato P.",
    location: "Bloemfontein, FS",
    text: "Great experience from quote to handover. 12-month warranty gives me peace of mind. Highly recommend.",
    rating: 5,
    lang: "en",
  },
];

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero.png"
            alt="Izzy IFix Tech repair lab"
            fill
            priority
            className="object-cover opacity-10"
          />
        </div>
        <MaxWidthWrapper classname="relative flex flex-col items-center gap-8 py-28 text-center">
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Revive your device with{" "}
            <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent">
              precision tech
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Izzy IFix Tech is a certified mobile & electronics repair lab.
            OEM-grade parts, ESD-safe benches, and a 12-month warranty — because
            your device deserves better than a drawer.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/repair"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-[0_0_30px_rgba(34,211,238,0.4)] transition hover:bg-primary"
            >
              Book a Repair
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold transition hover:bg-slate-50"
            >
              Get a Quote
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
            <video
              src="/video.mp4"
              width={640}
              height={360}
              className="w-full h-auto"
              autoPlay
              loop
              playsInline
              controls
              poster="/hero-2.png"
            />
          </div>
        </MaxWidthWrapper>
      </section>

      {/* Services */}
      <section className="relative py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              What we fix
            </h2>
            <p className="max-w-xl text-slate-600">
              From cracked glass to chip-level faults — every device, every
              brand.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 backdrop-blur transition hover:border-primary/40 hover:bg-white/[0.08]"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />
                <s.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      {/* Phone gallery */}
      <section className="relative py-24 bg-slate-50">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Devices we repair
            </h2>
            <p className="max-w-xl text-slate-600">
              Phones, tablets, laptops and more — restored to life.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: "/phones/iphone.png", alt: "iPhone", label: "iPhone" },
              { src: "/phones/samsung.png", alt: "Samsung", label: "Samsung" },
              { src: "/phones/ipad.png", alt: "iPad", label: "iPad" },
              { src: "/phones/macbook.png", alt: "MacBook", label: "MacBook" },
            ].map((p) => (
              <div
                key={p.label}
                className="relative group overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-square"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-contain object-center grayscale group-hover:grayscale-0 transition duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition duration-300" />
                <span className="absolute bottom-3 left-3 z-10 text-sm font-medium text-slate-900 opacity-0 group-hover:opacity-100 transition duration-300">
                  {p.label}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 text-center uppercase tracking-wider mt-4">
            Add phone images to public/phones/ (transparent PNGs)
          </p>
        </MaxWidthWrapper>
      </section>

      <FeaturesSection />

      {/* Process */}
      <section className="relative border-y border-slate-200 bg-white/[0.02] py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              How it works
            </h2>
            <p className="max-w-xl text-slate-600">
              Transparent, fast, guaranteed.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="font-mono text-3xl font-bold text-primary/60">
                  {s.n}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      {/* Reviews */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero-2.png"
            alt="Reviews background"
            fill
            priority
            className="object-cover opacity-10"
          />
        </div>
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Trusted by thousands
            </h2>
            <p className="max-w-xl text-slate-600">
              Real people, real repairs — from Katlehong to across Gauteng.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <div
                key={r.name}
                className={cn(
                  "relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:border-primary/50",
                  "animate-in fade-in slide-in-from-bottom-4",
                  i === 0 && "delay-70",
                  i === 1 && "delay-140",
                  i === 2 && "delay-210",
                  i === 3 && "delay-280",
                  i === 4 && "delay-350",
                  i === 5 && "delay-420",
                )}
              >
                <div className="absolute -top-3 -right-3 text-slate-100 text-6xl font-serif font-bold select-none">
                  “
                </div>
                <div className="relative z-10 flex gap-1 mb-5 text-primary">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 relative z-10">
                  {r.text}
                </p>
                <div className="relative z-10 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-900">
                      {r.name}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 text-slate-400" />
                      <span className="text-xs text-slate-500">{r.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <MaxWidthWrapper classname="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-white to-violet-500/10 p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.15),transparent_70%)]" />
          <div className="relative flex flex-col items-center gap-5">
            <Clock className="h-10 w-10 text-primary" />
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready in under an hour
            </h2>
            <p className="max-w-lg text-slate-700">
              Walk in or book online. No appointment needed for most repairs.
            </p>
            <Link
              href="/repair"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-primary-foreground"
            >
              Start Your Repair <Wrench className="h-4 w-4" />
            </Link>
          </div>
        </MaxWidthWrapper>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10">
        <MaxWidthWrapper classname="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <span>© 2026 Izzy Fix. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-slate-700">
              Contact
            </Link>
            <Link href="/repair" className="hover:text-slate-700">
              Repair
            </Link>
            <Link href="/projects" className="hover:text-slate-700">
              Projects
            </Link>
          </div>
        </MaxWidthWrapper>
      </footer>
    </main>
  );
}
