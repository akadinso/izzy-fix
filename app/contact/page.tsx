"use client";

import { useState } from "react";
import Link from "next/link";
import { Smartphone, Tablet, Laptop, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Image from "next/image";
import { Button as StatefulButton } from "@/components/ui/stateful-button";

const steps = ["Contact", "Device", "Issue", "Review"];

const devices = [
  { icon: Smartphone, label: "Phone" },
  { icon: Tablet, label: "Tablet" },
  { icon: Laptop, label: "Laptop" },
];

export default function ContactPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    device: "Phone",
    model: "",
    issue: "",
    urgency: "Standard",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 0) return form.name && form.email && form.phone;
    if (step === 1) return form.device && form.model;
    if (step === 2) return form.issue;
    return true;
  };
  const next = () => { if (canNext()) setStep((s) => Math.min(s + 1, steps.length - 1)); };
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (res.ok) {
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", device: "Phone", model: "", issue: "", urgency: "Standard", time: "" });
      setStep(0);
    }
  };

  if (submitted) {
    return (
      <main className="flex w-full flex-1 flex-col bg-white text-slate-900">
        <section className="relative overflow-hidden py-28">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/hero-2.png"
              alt="Request received"
              fill
              priority
              className="object-cover opacity-10"
            />
          </div>
          <MaxWidthWrapper classname="relative flex flex-col items-center gap-8 text-center">
            <CheckCircle2 className="h-16 w-16 text-primary" />
            <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Request <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent">Received</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-600">
              Thanks! We&apos;ll contact you within 15 minutes with a quote.
            </p>
            <button
              onClick={() => { setSubmitted(false); setStep(0); }}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-0.5"
            >
              New Request
            </button>
          </MaxWidthWrapper>
        </section>

        <footer className="border-t border-slate-200 py-10">
          <MaxWidthWrapper classname="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
            <span>© 2026 Izzy IFix Tech. All rights reserved.</span>
            <div className="flex gap-6">
              <Link href="/repair" className="hover:text-slate-700">Repair</Link>
              <Link href="/projects" className="hover:text-slate-700">Projects</Link>
              <Link href="/" className="hover:text-slate-700">Home</Link>
            </div>
          </MaxWidthWrapper>
        </footer>
      </main>
    );
  }

  return (
    <main className="flex w-full flex-1 flex-col bg-white text-slate-900">
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero-2.png"
            alt="Contact us"
            fill
            priority
            className="object-cover opacity-10"
          />
        </div>
        <MaxWidthWrapper classname="relative flex flex-col items-center gap-8 text-center">
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Book a <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent">Repair</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Tell us about your device and we&apos;ll get you a quote in minutes.
          </p>
          <p className="mt-1 text-sm text-slate-500">Or reach us: 0763690548 · Izzymbookings@gmail.com</p>
          <p className="mt-1 text-sm text-slate-500">
            Shop 14, Katlehong Mall, Katlehong, 1431, Gauteng
          </p>
        </MaxWidthWrapper>
      </section>

      <section className="relative py-24">
        <MaxWidthWrapper classname="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Step {step + 1} of {steps.length}: {steps[step]}</h2>
          </div>

          <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 backdrop-blur">
            <div className="mt-8 flex items-center gap-2">
              {steps.map((s, i) => (
                <div key={s} className="flex flex-1 items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition ${
                      i <= step                     ? "bg-primary text-primary-foreground" : "bg-white/10 text-slate-600"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <span className={`hidden text-xs sm:inline ${i <= step ? "text-slate-900" : "text-slate-500"}`}>{s}</span>
                  {i < steps.length - 1 && <div className={`h-px flex-1 ${i < step ? "bg-primary" : "bg-white/10"}`} />}
                </div>
              ))}
            </div>

            {step === 0 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 mt-8">
                <Field label="Full name" value={form.name} onChange={(v) => update("name", v)} placeholder="Jane Doe" />
                <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} placeholder="jane@example.com" />
                <Field label="Phone" type="tel" value={form.phone} onChange={(v) => update("phone", v)} placeholder="+27 00 000 0000" />
              </div>
            )}
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 mt-8">
                <label className="block text-sm font-medium text-slate-700">Device type</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {devices.map((d) => (
                    <button
                      type="button"
                      key={d.label}
                      onClick={() => update("device", d.label)}
                      className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition ${
                        form.device === d.label ? "border-primary bg-primary/10 text-primary" : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      <d.icon className="h-8 w-8" />
                      <span className="text-sm">{d.label}</span>
                    </button>
                  ))}
                </div>
                <Field label="Model" value={form.model} onChange={(v) => update("model", v)} placeholder="e.g. iPhone 15 Pro" />
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 mt-8">
                <label className="block text-sm font-medium text-slate-700">Describe the issue</label>
                <textarea
                  value={form.issue}
                  onChange={(e) => update("issue", e.target.value)}
                  rows={4}
                  placeholder="Cracked screen, won&apos;t charge, water damage..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-500 outline-none focus:border-primary"
                />
                <label className="block text-sm font-medium text-slate-700">Urgency</label>
                <div className="flex flex-wrap gap-3">
                  {["Standard", "Express", "Emergency"].map((u) => (
                    <button
                      type="button"
                      key={u}
                      onClick={() => update("urgency", u)}
                      className={`min-w-[88px] flex-1 rounded-xl border px-3 py-2 text-sm transition ${
                        form.urgency === u ? "border-primary bg-primary/10 text-primary" : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Preferred appointment time</label>
                  <input
                    type="datetime-local"
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-3 animate-in fade-in slide-in-from-right-4 mt-8 text-sm">
                <ReviewRow label="Name" value={form.name} />
                <ReviewRow label="Email" value={form.email} />
                <ReviewRow label="Phone" value={form.phone} />
                <ReviewRow label="Device" value={`${form.device} ${form.model}`} />
                <ReviewRow label="Issue" value={form.issue} />
                <ReviewRow label="Urgency" value={form.urgency} />
                <ReviewRow label="Time" value={form.time} />
              </div>
            )}

            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={prev}
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  disabled={!canNext()}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-0.5 disabled:opacity-40"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <StatefulButton
                  type="submit"
                  className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] min-w-[140px]"
                  onClick={submit}
                >
                  Submit
                </StatefulButton>
              )}
            </div>
          </form>
        </MaxWidthWrapper>
      </section>

        <footer className="border-t border-slate-200 py-10">
          <MaxWidthWrapper classname="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
            <span>© 2026 Izzy IFix Tech. All rights reserved.</span>
            <div className="flex gap-6">
              <Link href="/repair" className="hover:text-slate-700">Repair</Link>
              <Link href="/projects" className="hover:text-slate-700">Projects</Link>
              <Link href="/" className="hover:text-slate-700">Home</Link>
            </div>
          </MaxWidthWrapper>
      </footer>
    </main>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-500 outline-none focus:border-primary"
      />
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-200 pb-2">
      <span className="text-slate-600">{label}</span>
      <span className="text-right text-slate-900">{value || "—"}</span>
    </div>
  );
}
