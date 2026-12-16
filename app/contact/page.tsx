"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Laptop,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Tablet,
} from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { cn } from "@/lib/utils";

const STEPS = ["Contact", "Device", "Issue", "Review"];
const URGENCIES = ["Standard", "Express", "Emergency"];
const DEVICES = [
  { icon: Smartphone, label: "Phone" },
  { icon: Tablet, label: "Tablet" },
  { icon: Laptop, label: "Laptop" },
];

const ADDRESS = "Shop 14, Katlehong Mall, Katlehong, 1431, Gauteng";
const CONTACTS = [
  { icon: Phone, label: "076 369 0548", href: "tel:0763690548" },
  {
    icon: Mail,
    label: "Izzymbookings@gmail.com",
    href: "mailto:Izzymbookings@gmail.com",
  },
  {
    icon: MapPin,
    label: ADDRESS,
    href: `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`,
  },
];

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  device: "Phone",
  model: "",
  issue: "",
  urgency: "Standard",
  time: "",
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const INPUT = cn(
  "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground",
  FOCUS,
);
const PRIMARY = cn(
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60",
  FOCUS,
);
const CHOICE =
  "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border p-3 text-sm font-medium transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:text-primary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary";

export default function ContactPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">(
    "idle",
  );
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const update = (key: keyof typeof EMPTY_FORM, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));
  const goTo = (target: number) => {
    moved.current = true;
    setStatus("idle");
    setStep(target);
  };

  // Move focus to the new step's heading, but not on first page load.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step, status === "sent"]);

  // One submit path for the button and the Enter key.
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (step === 2 && !form.issue.trim()) return;
    if (step < STEPS.length - 1) return goTo(step + 1);
    if (status === "sending") return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setForm(EMPTY_FORM);
      setStep(0);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const review = [
    { label: "Name", value: form.name, step: 0 },
    { label: "Email", value: form.email, step: 0 },
    { label: "Phone", value: form.phone, step: 0 },
    { label: "Device", value: `${form.device}, ${form.model}`, step: 1 },
    { label: "Issue", value: form.issue, step: 2 },
    { label: "Urgency", value: form.urgency, step: 2 },
    { label: "Preferred time", value: form.time.replace("T", " at "), step: 2 },
  ];

  return (
    <main className="flex w-full flex-1 flex-col bg-background text-foreground">
      <section className="relative isolate overflow-hidden py-16 lg:py-24">
        <Image
          src="/hero-2.png"
          alt=""
          fill
          priority
          className="-z-10 object-cover opacity-10"
        />

        <MaxWidthWrapper classname="grid items-start gap-12 lg:grid-cols-[2fr_3fr]">
          <div>
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
              Book a repair
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Tell us about your device and we&apos;ll get you a quote in
              minutes.
            </p>
            <ul className="mt-8 space-y-2">
              {CONTACTS.map(({ icon: Icon, label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl text-sm hover:text-primary",
                      FOCUS,
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0 text-primary" />
                    <span className="min-w-0 break-words">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-xl sm:p-8">
            {status === "sent" ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-primary" />
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-3xl font-bold outline-none"
                >
                  Request received
                </h2>
                <p className="text-muted-foreground">
                  Thanks! We&apos;ll contact you within 15 minutes with a quote.
                </p>
                <button
                  type="button"
                  onClick={() => goTo(0)}
                  className={PRIMARY}
                >
                  New request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <ol className="grid grid-cols-4 gap-2">
                  {STEPS.map((label, i) => (
                    <li
                      key={label}
                      aria-current={i === step ? "step" : undefined}
                    >
                      <div
                        className={cn(
                          "h-1.5 rounded-full transition-colors",
                          i <= step ? "bg-primary" : "bg-muted",
                        )}
                      />
                      <span
                        className={cn(
                          "mt-2 block text-xs",
                          i === step
                            ? "font-semibold"
                            : "text-muted-foreground",
                        )}
                      >
                        {label}
                      </span>
                    </li>
                  ))}
                </ol>

                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-8 text-2xl font-bold outline-none"
                >
                  {
                    [
                      "How can we reach you?",
                      "Which device?",
                      "What's wrong?",
                      "Check your details",
                    ][step]
                  }
                </h2>

                <div
                  key={step}
                  className="mt-5 space-y-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4"
                >
                  {step === 0 && (
                    <>
                      <Field
                        label="Full name"
                        autoComplete="name"
                        value={form.name}
                        onChange={(v) => update("name", v)}
                      />
                      <Field
                        label="Email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(v) => update("email", v)}
                      />
                      <Field
                        label="Phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(v) => update("phone", v)}
                      />
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <fieldset>
                        <legend className="mb-1.5 text-sm font-medium">
                          Device type
                        </legend>
                        <div className="grid grid-cols-3 gap-3">
                          {DEVICES.map(({ icon: Icon, label }) => (
                            <label
                              key={label}
                              className={cn(CHOICE, "flex-col py-4")}
                            >
                              <input
                                type="radio"
                                name="device"
                                className="sr-only"
                                checked={form.device === label}
                                onChange={() => update("device", label)}
                              />
                              <Icon className="h-7 w-7" />
                              {label}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <Field
                        label="Model"
                        placeholder="e.g. iPhone 15 Pro"
                        value={form.model}
                        onChange={(v) => update("model", v)}
                      />
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <label className="block text-sm font-medium">
                        Describe the issue
                        <textarea
                          required
                          rows={4}
                          value={form.issue}
                          onChange={(e) => update("issue", e.target.value)}
                          placeholder="Cracked screen, won't charge, water damage..."
                          className={INPUT}
                        />
                      </label>
                      <fieldset>
                        <legend className="mb-1.5 text-sm font-medium">
                          Urgency
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {URGENCIES.map((u) => (
                            <label key={u} className={CHOICE}>
                              <input
                                type="radio"
                                name="urgency"
                                className="sr-only"
                                checked={form.urgency === u}
                                onChange={() => update("urgency", u)}
                              />
                              {u}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <Field
                        label="Preferred appointment time (optional)"
                        type="datetime-local"
                        required={false}
                        value={form.time}
                        onChange={(v) => update("time", v)}
                      />
                    </>
                  )}

                  {step === 3 && (
                    <dl className="divide-y divide-border text-sm">
                      {review.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-start gap-4 py-3"
                        >
                          <dt className="w-28 shrink-0 text-muted-foreground">
                            {row.label}
                          </dt>
                          <dd className="min-w-0 flex-1 break-words">
                            {row.value || "Not given"}
                          </dd>
                          <button
                            type="button"
                            onClick={() => goTo(row.step)}
                            aria-label={`Edit ${row.label}`}
                            className={cn(
                              "rounded text-primary hover:underline",
                              FOCUS,
                            )}
                          >
                            Edit
                          </button>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>

                {status === "error" && (
                  <p role="alert" className="mt-4 text-sm text-destructive">
                    Your request didn&apos;t send. Try again, or call 076 369
                    0548.
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => goTo(step - 1)}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium hover:bg-accent",
                      step === 0 && "invisible",
                      FOCUS,
                    )}
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    // Stops a double-click on "Next" from also sending the request.
                    onClick={(e) => e.detail > 1 && e.preventDefault()}
                    className={PRIMARY}
                  >
                    {status === "sending" && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    {step < STEPS.length - 1
                      ? "Next"
                      : status === "sending"
                        ? "Sending"
                        : "Send request"}
                    {step < STEPS.length - 1 && (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </MaxWidthWrapper>
      </section>

      <footer className="border-t border-border py-10">
        <MaxWidthWrapper classname="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <span>© 2026 Izzy IFix Tech. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/repair" className="hover:text-foreground">
              Repair
            </Link>
            <Link href="/projects" className="hover:text-foreground">
              Projects
            </Link>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </div>
        </MaxWidthWrapper>
      </footer>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = true,
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type={type}
        value={value}
        required={required}
        // Rejects entries that are only spaces.
        pattern={type === "text" || type === "tel" ? ".*\\S.*" : undefined}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={INPUT}
      />
    </label>
  );
}
