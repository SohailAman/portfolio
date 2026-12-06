"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

const SUBJECTS = [
  "AI / LLM Frontend",
  "Enterprise SaaS",
  "Dashboard / Real-time",
  "Design System",
  "PWA / Electron",
  "Migration / Rescue",
  "Technical Co-founding",
  "Other",
];

const SUBJECT_OPTIONS = SUBJECTS.map((value) => ({ label: value, value }));

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const emailConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
const SUCCESS_DISPLAY_MS = 5 * 1000;

function getEmailSubject(value: string) {
  return value.replace(/\s*\/\s*/g, " and ");
}

/** ContactForm — sends the submitted project brief through EmailJS. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]!);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error" | "missing">("idle");

  useEffect(() => {
    if (status !== "sent") return;

    const timeout = window.setTimeout(() => {
      setStatus("idle");
    }, SUCCESS_DISPLAY_MS);

    return () => window.clearTimeout(timeout);
  }, [status]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pending.current) return;
    setStatus("idle");

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    pending.current = true;
    setSending(true);
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: CONTACT.email,
          name,
          email,
          phone: phone || "Not provided",
          whatsapp: phone || "Not provided",
          reply_to: email,
          subject: getEmailSubject(subject),
          message: body || "(No additional project details provided.)",
          time: new Date().toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Karachi",
          }),
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setStatus("sent");
      setName("");
      setEmail("");
      setPhone("");
      setSubject(SUBJECTS[0]!);
      setBody("");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  function handleWhatsApp() {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus("missing");
      return;
    }

    const message = [
      "Hi Sohail,",
      "I would like to discuss a project with you.",
      "",
      "Personal details",
      `${name} · ${email} · ${phone}`,
      "",
      "Project",
      `Type: ${getEmailSubject(subject)}`,
      body.trim() || "I have not added any further details yet.",
      "",
      "Thanks,",
      name,
    ].join("\n");

    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="relative p-7 lg:p-9 rounded-2xl border border-foreground/8 bg-card overflow-hidden">
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-blue/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-center gap-2 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue shadow-[0_0_6px_var(--color-blue)]" />
        <span className="font-mono text-xs text-muted-foreground tracking-[0.18em] uppercase">
          {`// message → ${CONTACT.email}`}
        </span>
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
        </div>
      </div>
        <div className="flex flex-col gap-1.5 mt-4">
          <Label htmlFor="phone">Phone (optional for email)</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 300 000 0000"
            autoComplete="tel"
          />
        </div>

      <div className="relative flex flex-col gap-1.5 mt-4">
        <Label htmlFor="subject">Project type</Label>
        <Select
          id="subject"
          name="subject"
          value={subject}
          onValueChange={setSubject}
          options={SUBJECT_OPTIONS}
          aria-label="Project type"
        />
      </div>

      <div className="relative flex flex-col gap-1.5 mt-4">
        <Label htmlFor="body">Project details</Label>
        <Textarea
          id="body"
          name="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Stack, timeline, budget, links to Figma / GitHub — anything that helps me scope it."
          rows={6}
        />
      </div>

      <div className="relative mt-5 flex flex-col gap-3 min-[420px]:flex-row">
        {status === "sent" ? (
          <div
            className="flex min-h-9 flex-1 items-center justify-center rounded-lg border border-green/30 bg-green/10 px-3 text-center font-mono text-xs uppercase tracking-[0.12em] text-green"
            role="status"
          >
            Message sent successfully
          </div>
        ) : emailConfigured ? (
          <Button
            type="submit"
            variant="default"
            size="lg"
            data-cursor-target="action"
            className="flex-1"
            disabled={sending}
          >
            {sending ? (
              <>
                <span
                  aria-hidden
                  className="size-3.5 animate-spin rounded-full border-2 border-foreground/35 border-t-white"
                />
                Sending...
              </>
            ) : (
              <>
                Send Message <span aria-hidden>→</span>
              </>
            )}
          </Button>
        ) : (
          <a href={"mailto:" + CONTACT.email} className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-primary brand-fill px-4 text-sm font-medium text-primary-foreground">
            Open email app
          </a>
        )}
        <Button
          type="button"
          variant="default"
          size="lg"
          onClick={handleWhatsApp}
          disabled={sending || status === "sent"}
        >
          WhatsApp
        </Button>
      </div>

      <p
        className="relative font-mono text-xs text-muted-foreground mt-4 tracking-[0.14em] uppercase text-center"
        aria-live="polite"
      >
        {status === "missing"
          ? "Add your name, email and WhatsApp number first"
          : status === "error"
            ? <>Message couldn’t be sent. Try again or <a className="underline" href={"mailto:" + CONTACT.email}>email me directly</a>.</>
            : status === "sent"
              ? "I will reply soon"
              : emailConfigured ? "Send a message to " + CONTACT.email : "Use email or WhatsApp to get in touch"}
      </p>
    </form>
  );
}
