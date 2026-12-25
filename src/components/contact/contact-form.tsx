"use client";

import {
  ArrowLeft, ArrowRight, Briefcase, Contact, Handshake, Mail, MessageCircle, UserRound,
} from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { siWhatsapp } from "simple-icons";
import { CONTACT } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const LIMIT_KEY = "vibedev-contact-attempts-v1";
type Attempt = { identity: string; name: string; at: string };
let memoryAttempts: Attempt[] = [];

function readAttempts(storage: Storage): Attempt[] {
  try {
    const value: unknown = JSON.parse(storage.getItem(LIMIT_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is Attempt => !!item && typeof item.identity === "string" && typeof item.name === "string" && typeof item.at === "string") : [];
  } catch { return []; }
}

function reserveAttempt(name: string, phone: string): string | null {
  const normalizedName = name.trim().toLowerCase().replace(/\s+/g, " ");
  const number = phone.replace(/\D/g, "");
  const identity = number ? "phone:" + number : "name:" + normalizedName;
  let session: Attempt[] = [];
  let device: Attempt[] = [];
  try { session = readAttempts(window.sessionStorage); } catch {}
  try { device = readAttempts(window.localStorage); } catch {}
  const all = [...session, ...device, ...memoryAttempts];
  if (all.some(item => item.identity === identity || (!number && item.name === normalizedName) || (item.identity.startsWith("name:") && item.name === normalizedName))) return "These contact details have already been shared from this browser.";
  if (session.length >= 3 || device.length >= 3 || memoryAttempts.length >= 3) return "You have reached the three-inquiry limit for this browser.";
  const attempt = { identity, name: normalizedName, at: new Date().toISOString() };
  memoryAttempts.push(attempt);
  try { window.sessionStorage.setItem(LIMIT_KEY, JSON.stringify([...session, attempt])); } catch {}
  try { window.localStorage.setItem(LIMIT_KEY, JSON.stringify([...device, attempt])); } catch {}
  return null;
}

function visitorContext(): string[] {
  const ua = navigator.userAgent;
  const os = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "iOS / iPadOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Unknown";
  const browser = /Edg|EdgiOS|EdgA/.test(ua) ? "Edge" : /OPR|Opera/.test(ua) ? "Opera" : /Firefox|FxiOS/.test(ua) ? "Firefox" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "Other";
  return [
    "Visitor context (browser-reported):",
    "Browser: " + browser + " " + (ua.match(/(?:Edg|EdgiOS|EdgA|OPR|Firefox|FxiOS|Chrome|CriOS|Version)\/([\d.]+)/)?.[1] ?? ""),
    "Operating system: " + os,
    "Language: " + navigator.language,
    "Time zone: " + Intl.DateTimeFormat().resolvedOptions().timeZone,
    "Local time: " + new Date().toLocaleString(),
    "Viewport: " + window.innerWidth + " × " + window.innerHeight,
    "Screen: " + screen.width + " × " + screen.height,
    "Device category (estimated): " + (/iPad|Tablet/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "Tablet" : /Mobile|iPhone|Android/.test(ua) ? "Mobile" : "Desktop"),
    ...(document.referrer ? ["Referral: " + new URL(document.referrer).hostname] : []),
    ...["utm_source", "utm_medium", "utm_campaign"].flatMap(key => { const value = new URLSearchParams(location.search).get(key); return value ? [key + ": " + value.slice(0, 100)] : []; }),
  ];
}

const REASONS = [
  { label: "Hire me for a project", subject: "Project inquiry", icon: Briefcase },
  { label: "Explore a collaboration", subject: "Collaboration", icon: Handshake },
  { label: "Something else", subject: "General inquiry", icon: MessageCircle },
];

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

const STEPS = [
  { title: "How can I help you?", hint: "Let me know what you have in mind.", icon: MessageCircle },
  { title: "May I know your name or company name?", hint: "Let me know who I’ll be speaking with.", icon: UserRound },
  { title: "Please share your email", hint: "You can skip this if you prefer WhatsApp.", icon: Mail },
  { title: "Please share your WhatsApp number", hint: "Include your country code so I can get back to you.", icon: Contact },
];

export function ContactForm() {
  const hintId = useId();
  const errorId = useId();
  const [step, setStep] = useState(0);
  const [backward, setBackward] = useState(false);
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const pending = useRef(false);
  const shouldFocus = useRef(false);
  const lastStep = step === STEPS.length - 1;
  const { title, hint, icon: StepIcon } = STEPS[step]!;

  useEffect(() => {
    if (!submissionError && !nameError) return;
    const timer = window.setTimeout(() => { setSubmissionError(""); setNameError(false); }, 3000);
    return () => window.clearTimeout(timer);
  }, [submissionError, nameError]);

  function goToStep(nextStep: number) {
    setSubmissionError("");
    shouldFocus.current = true;
    setBackward(nextStep < step);
    setNameError(false);
    setStep(nextStep);
  }

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 2) { goToStep(3); return; }
    if (step !== 1) return;
    if (!name.trim()) {
      setNameError(true);
      event.currentTarget.querySelector("input")?.focus();
      return;
    }
    goToStep(2);
  }

  async function openConversation(viaWhatsApp = false) {
    if (!name.trim() || pending.current || sent) return;
    if (phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15) { setSubmissionError("Enter a valid phone number including your country code."); return; }
    const error = reserveAttempt(name, phone);
    if (error) { if (!viaWhatsApp) setSubmissionError(error); return; }
    setSubmissionError("");
    const message = [
      "Hi Sohail,",
      "",
      `I'm reaching out about: ${subject}.`,
      "",
      `Name: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      ...(email.trim() ? [`Email: ${email.trim()}`] : []),
    ].join("\n");

    {
      pending.current = true;
      if (!viaWhatsApp) setSending(true);
      try {
        const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || process.env.NEXT_EMAILJS_SERVICE_ID;
        const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || process.env.NEXT_EMAILJS_TEMPLATE_ID;
        const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || process.env.NEXT_EMAILJS_PUBLIC_KEY;
        if (!service || !template || !key) throw new Error("EmailJS configuration missing");
        const params = {
          to_email: CONTACT.email, name: name.trim(), email: email.trim() || "Not provided", reply_to: email.trim() || CONTACT.email,
          phone: phone.trim() || "Not provided", whatsapp: phone.trim() || "Not provided",
          subject: viaWhatsApp ? `WhatsApp inquiry initiated — ${subject}` : subject, message: [message, ...(viaWhatsApp ? ["", "Contact action: WhatsApp opened (message delivery not confirmed)"] : []), "", ...visitorContext()].join("\n"),
          time: new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" }),
        };
        const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ service_id: service, template_id: template, user_id: key, template_params: params }),
          keepalive: true,
        });
        if (!response.ok) throw new Error("EmailJS delivery failed: " + response.status);
        if (!viaWhatsApp) setSent(true);
      } catch (error) {
        console.warn("Contact notification failed", error);
        // Release the reservation so a failed delivery can be retried.
        const attempt = memoryAttempts.pop();
        if (attempt) for (const kind of ["sessionStorage", "localStorage"] as const) {
          try { const storage = window[kind]; storage.setItem(LIMIT_KEY, JSON.stringify(readAttempts(storage).filter(item => item.identity !== attempt.identity || item.at !== attempt.at))); } catch {}
        }
        if (!viaWhatsApp) setSubmissionError("Could not send your details. Please try again or chat on WhatsApp.");
      } finally { pending.current = false; setSending(false); }
      return;
    }

  }

  function chatOnWhatsApp() {
    if (phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15) { setSubmissionError("Enter a valid phone number including your country code."); return; }
    const topic = subject === "Project inquiry" ? "a project I have in mind" : subject === "Collaboration" ? "a possible collaboration" : "something I would like your help with";
    const message = `Hey Sohail, I’d like to discuss ${topic}. Let me know when you’re available to chat.`;
    void openConversation(true);
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleContinue} className="relative flex min-h-[22rem] sm:min-h-96 min-w-0 flex-col overflow-hidden rounded-2xl border border-foreground/8 bg-card card-inset">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-blue/10 blur-3xl" />
      <div className="relative mb-2 grid min-h-6 grid-cols-[1.5rem_minmax(0,1fr)_1.5rem] items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            aria-label="Back to previous step"
            className="col-start-1 row-start-1 grid size-6 place-items-center rounded border border-foreground/25 text-foreground transition-colors hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            onClick={() => goToStep(step - 1)}
          >
            <ArrowLeft aria-hidden className="size-3.5" />
          </button>
        )}
        <p className="col-start-2 row-start-1 text-center font-mono text-xs text-muted-foreground">Step {step + 1} of {STEPS.length}</p>
      </div>
      <div
        role="progressbar"
        aria-label="Contact form progress"
        aria-valuemin={0}
        aria-valuemax={STEPS.length}
        aria-valuenow={step + 1}
        className="relative h-1 overflow-hidden rounded-full bg-foreground/10"
      >
        <div
          className="brand-fill h-full origin-left motion-safe:transition-transform motion-safe:duration-300"
          style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
        />
      </div>

      <div
        key={step}
        className={`relative flex flex-1 flex-col items-center justify-center gap-3 pt-4 sm:gap-4 sm:pt-5 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200 ${backward ? "motion-safe:slide-in-from-left-2" : "motion-safe:slide-in-from-right-2"}`}
      >
        <div className="grid size-12 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-blue">
          <StepIcon aria-hidden className="size-6" />
        </div>
        <div className="min-w-0 w-full flex flex-col items-center gap-1">
          <h3
            ref={(element) => {
              if (element && shouldFocus.current) {
                shouldFocus.current = false;
                element.focus({ preventScroll: true });
              }
            }}
            tabIndex={-1}
            className="w-full min-w-0 font-display text-xl font-semibold leading-[1.4] whitespace-normal [overflow-wrap:anywhere] text-balance outline-none sm:text-2xl"
          >
            {title}
          </h3>
          <p id={hintId} className="w-full max-w-xs text-sm leading-normal text-muted-foreground">{hint}</p>
        </div>

        {step === 0 ? (
          <div className="grid w-full max-w-xs gap-2">
            {REASONS.map(({ label, subject: option, icon: Icon }) => (
              <Button key={option} type="button" variant="outline" size="lg" className="whitespace-normal h-auto min-h-10 py-2 leading-normal [&_svg]:shrink-0" aria-pressed={subject === option} onClick={() => {
                setSubject(option);
                goToStep(1);
              }}>
                <Icon aria-hidden /> {label}
              </Button>
            ))}
          </div>
        ) : (
          <div className="flex w-full max-w-xs flex-col gap-3">
            {step === 2 ? (
              <>
                <Input aria-label="Your email (optional)" type="email" autoComplete="email" value={email} onChange={event => { setEmail(event.target.value); setSubmissionError(""); }} placeholder="Your email (optional)" className="h-[34px] text-center" />
                <Button type="submit" size="lg">Continue <ArrowRight aria-hidden /></Button>
              </>
            ) : lastStep ? (
              <>
                <Input aria-label="WhatsApp number" aria-describedby={hintId} type="tel" required autoComplete="tel" value={phone} onChange={(event) => { setPhone(event.target.value); setSubmissionError(""); }} placeholder="+92 300 000 0000" className="h-[34px] text-center" />
                <Button type="button" size="lg" onClick={() => void openConversation()} disabled={sending || sent}>
                  <Mail aria-hidden /> {sending ? "Sending..." : sent ? "Info shared" : "Share Info"}
                </Button>
                {submissionError && <p role="alert" className="text-sm text-destructive">{submissionError}</p>}
                <button type="button" onClick={chatOnWhatsApp}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-foreground/15 px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <WhatsAppIcon /> Reach out via WhatsApp
                </button>
                <p className="text-xs text-muted-foreground">
                  Both options share your contact details and basic browser context with me.
                </p>
              </>
            ) : (
              <>
                <Input aria-label="Your name or company name" aria-describedby={nameError ? errorId : hintId} aria-invalid={nameError} autoComplete="name" required value={name} onChange={(event) => {
                  setName(event.target.value);
                  setNameError(false);
                }} placeholder="Your name or company name" className="h-[34px] text-center" />
                {nameError && <p id={errorId} role="alert" className="text-sm text-destructive">Enter your name or company name to continue.</p>}
                <Button type="submit" size="lg">Continue <ArrowRight aria-hidden /></Button>
              </>
            )}
          </div>
        )}

      </div>
    </form>
  );
}
