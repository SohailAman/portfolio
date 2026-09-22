"use client";

import emailjs from "@emailjs/browser";
import { useEffect, useState } from "react";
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
    setStatus("idle");

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    setSending(true);
    try {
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
    <form onSubmit={handleSubmit} className="relative p-7 lg:p-9 rounded-2xl border border-white/8 bg-card overflow-hidden">
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-blue/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-center gap-2 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue shadow-[0_0_6px_var(--color-blue)]" />
        <span className="font-mono text-[10px] text-white/40 tracking-[0.18em] uppercase">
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
          <Label htmlFor="phone">WhatsApp / phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 300 000 0000"
            autoComplete="tel"
            required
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

      <div className="relative flex gap-3 mt-5">
        {status === "sent" ? (
          <div
            className="flex min-h-9 flex-1 items-center justify-center rounded-lg border border-green/30 bg-green/10 px-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-green"
            role="status"
          >
            Message sent successfully
          </div>
        ) : (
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
                  className="size-3.5 animate-spin rounded-full border-2 border-white/35 border-t-white"
                />
                Sending...
              </>
            ) : (
              <>
                Send Message <span aria-hidden>→</span>
              </>
            )}
          </Button>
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
        className="relative font-mono text-[9px] text-white/30 mt-4 tracking-[0.14em] uppercase text-center"
        aria-live="polite"
      >
        {status === "missing"
          ? "Add your name, email and WhatsApp number first"
          : status === "error"
            ? "Message could not send · please check your EmailJS configuration and try again"
            : status === "sent"
              ? "I will reply soon"
              : `Send securely to ${CONTACT.email}`}
      </p>
    </form>
  );
}
