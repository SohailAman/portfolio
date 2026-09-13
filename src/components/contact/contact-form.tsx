"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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

/** ContactForm — opens the user's mail client with a pre-filled body. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]!);
  const [body, setBody] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subjectLine = `[VibeDev] ${subject}`;
    const bodyText = [
      `Hi Sohail,`,
      ``,
      body || "(Tell me about your project, the stack, timeline and budget.)",
      ``,
      `— ${name || "Your name"}${email ? ` (${email})` : ""}`,
    ].join("\n");
    const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = href;
  }

  return (
    <form onSubmit={handleSubmit} className="relative p-7 lg:p-9 rounded-2xl border border-white/8 bg-(--color-card) overflow-hidden">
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

      <div className="relative flex flex-col gap-1.5 mt-4">
        <Label htmlFor="subject">Project type</Label>
        <select
          id="subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="flex h-11 w-full rounded-lg border border-white/6 bg-(--color-card) px-3 py-2 text-[12px] text-white focus-visible:outline-none focus-visible:border-blue/50 focus-visible:ring-1 focus-visible:ring-blue/30"
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s} className="bg-(--color-card) text-white">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="relative flex flex-col gap-1.5 mt-4">
        <Label htmlFor="body">Project details</Label>
        <Textarea
          id="body"
          name="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Stack, timeline, budget, links to Figma / GitHub — anything that helps me scope it."
          rows={5}
        />
      </div>

      <div className="relative flex gap-3 mt-5">
        <Button
          type="submit"
          variant="default"
          size="lg"
          data-cursor-target="action"
          className="flex-1"
        >
          Send Message <span aria-hidden>→</span>
        </Button>
        <Button
          type="button"
          variant="default"
          size="lg"
          onClick={() => {
            window.location.href = `https://wa.me/${CONTACT.whatsapp}`;
          }}
        >
          WhatsApp
        </Button>
      </div>

      <p className="relative font-mono text-[9px] text-white/30 mt-4 tracking-[0.14em] uppercase text-center">
        Submitting opens your mail client · {CONTACT.email}
      </p>
    </form>
  );
}
