import { Smartphone, Tablet, Laptop, Watch, Gamepad2, Headphones, Camera, BatteryCharging } from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Link from "next/link";
import Image from "next/image";

const items = [
  { icon: Smartphone, title: "Smartphones", desc: "Screen, battery, charging port, camera, water damage." },
  { icon: Tablet, title: "Tablets", desc: "iPad & Android — glass, LCD, battery, dock connector." },
  { icon: Laptop, title: "Laptops", desc: "Keyboard, screen, hinge, SSD/RAM upgrades, OS." },
  { icon: Watch, title: "Smartwatches", desc: "Screen, battery, band, sensor calibration." },
  { icon: Gamepad2, title: "Consoles", desc: "HDMI port, disc drive, fan, thermal paste." },
  { icon: Headphones, title: "Audio", desc: "Earbuds, headphones, speakers — driver & battery." },
  { icon: Camera, title: "Cameras", desc: "Lens, sensor cleaning, shutter, LCD." },
  { icon: BatteryCharging, title: "Power", desc: "Power banks, chargers, cables diagnostics." },
];

export default function RepairPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-white text-slate-900">
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero-2.png"
            alt="Repair services"
            fill
            priority
            className="object-cover opacity-10"
          />
        </div>
        <MaxWidthWrapper classname="relative flex flex-col items-center gap-8 text-center">
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            What We <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent">Repair</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Every device, every brand — diagnosed free, fixed right.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-0.5"
          >
            Get a Quote
          </Link>
        </MaxWidthWrapper>
      </section>

      <section className="relative py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">All Services</h2>
            <p className="max-w-xl text-slate-600">From cracked glass to chip-level faults.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => (
              <div
                key={it.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 backdrop-blur transition hover:border-primary/40"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />
                <it.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{it.desc}</p>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      <section className="relative border-y border-slate-200 bg-white/[0.02] py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Why Choose Us</h2>
            <p className="max-w-xl text-slate-600">Quality you can trust.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { n: "01", title: "OEM Parts", desc: "Genuine components with warranty." },
              { n: "02", title: "Certified Techs", desc: "Trained on Apple, Samsung, and more." },
              { n: "03", title: "Same Day", desc: "Most repairs under 1 hour." },
              { n: "04", title: "12-Month Warranty", desc: "Peace of mind on every fix." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="font-mono text-3xl font-bold text-primary/60">{s.n}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      <footer className="border-t border-slate-200 py-10">
        <MaxWidthWrapper classname="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <span>© 2026 Izzy IFix Tech. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-slate-700">Contact</Link>
            <Link href="/projects" className="hover:text-slate-700">Projects</Link>
            <Link href="/" className="hover:text-slate-700">Home</Link>
          </div>
        </MaxWidthWrapper>
      </footer>
    </main>
  );
}
