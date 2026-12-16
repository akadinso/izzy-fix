import MaxWidthWrapper from "@/components/MaxWidthWrapper";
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
    name: "Maya R.",
    text: "Phone back in 40 minutes, looks brand new. Incredible service.",
    rating: 5,
  },
  {
    name: "Daniel K.",
    text: "Saved my water-damaged iPhone. Honest pricing, no upsell.",
    rating: 5,
  },
  {
    name: "Priya S.",
    text: "Micro-soldering fixed what Apple said was unrepairable.",
    rating: 5,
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
      <section className="relative py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Trusted by thousands
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-slate-200">“{r.text}”</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {r.name}
                  </span>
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
