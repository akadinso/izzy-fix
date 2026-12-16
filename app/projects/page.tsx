import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Link from "next/link";
import Image from "next/image";

export default function ProjectsPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-white text-slate-900">
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero.png"
            alt="Our projects"
            fill
            priority
            className="object-cover opacity-10"
          />
        </div>
        <MaxWidthWrapper classname="relative flex flex-col items-center gap-8 text-center">
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Our <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            A showcase of devices we&apos;ve brought back to life.
          </p>
        </MaxWidthWrapper>
      </section>

      {/* Video showcase */}
      <section className="relative py-24 border-t border-slate-200">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero-2.png"
            alt="Video showcase"
            fill
            priority
            className="object-cover opacity-10"
          />
        </div>
        <MaxWidthWrapper classname="relative flex flex-col items-center gap-8 text-center">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            See our work in action
          </h2>
          <p className="max-w-2xl text-lg text-slate-600">
            Watch how we bring devices back to life.
          </p>
          <div className="mt-8 relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl w-full max-w-4xl">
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

      <section className="relative py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Recent Repairs</h2>
            <p className="max-w-xl text-slate-600">Every device has a story.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "iPhone 15 Pro", issue: "Screen replacement", time: "45 min" },
              { title: "MacBook Pro 16", issue: "Keyboard & battery", time: "2 hours" },
              { title: "iPad Pro 12.9", issue: "Water damage recovery", time: "3 hours" },
              { title: "Samsung S24 Ultra", issue: "Back glass repair", time: "1 hour" },
              { title: "Gaming Laptop", issue: "Thermal paste & fan", time: "90 min" },
              { title: "Pixel 8 Pro", issue: "Charge port fix", time: "30 min" },
            ].map((p, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 backdrop-blur transition hover:border-primary/40 hover:bg-white/[0.08]"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition group-hover:bg-primary/20" />
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.issue}</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                  <span>⏱</span> {p.time}
                </div>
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
            <Link href="/repair" className="hover:text-slate-700">Repair</Link>
            <Link href="/" className="hover:text-slate-700">Home</Link>
          </div>
        </MaxWidthWrapper>
      </footer>
    </main>
  );
}
