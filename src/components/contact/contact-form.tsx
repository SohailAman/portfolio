"use client";

import {
  ArrowLeft, ArrowRight, Briefcase, Contact, Handshake, Mail, MessageCircle, UserRound,
} from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { siWhatsapp } from "simple-icons";
import { CONTACT } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

const CHANNELS = [
  { label: "Email", icon: Mail },
  { label: "WhatsApp", icon: WhatsAppIcon },
] as const;

const STEPS = [
  { title: "Why are you getting in touch?", hint: "Pick the closest match.", icon: MessageCircle },
  { title: "Where would you like to chat?", hint: "Choose how you’d like to open the conversation.", icon: Mail },
  { title: "What’s your name?", hint: "I’ll know who’s reaching out.", icon: UserRound },
  { title: "What's your WhatsApp number?", hint: "Optional. Include your country code if you'd like me to reach you there.", icon: Contact },
];

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const hintId = useId();
  const errorId = useId();
  const [step, setStep] = useState(0);
  const [backward, setBackward] = useState(false);
  const [subject, setSubject] = useState("");
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]["label"]>("Email");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState(false);
  const shouldFocus = useRef(false);
  const lastStep = step === STEPS.length - 1;
  const { title, hint, icon: StepIcon } = STEPS[step]!;

  function goToStep(nextStep: number) {
    shouldFocus.current = true;
    setBackward(nextStep < step);
    setNameError(false);
    setStep(nextStep);
  }

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step !== 2) return;
    if (!name.trim()) {
      setNameError(true);
      event.currentTarget.querySelector("input")?.focus();
      return;
    }
    goToStep(3);
  }

  function openConversation() {
    const message = [
      "Hi Sohail,",
      "",
      `I'm reaching out about: ${subject}.`,
      "",
      `Name: ${name.trim()}`,
      ...(phone.trim() ? [`WhatsApp: ${phone.trim()}`] : []),
    ].join("\n");

    if (channel === "Email") {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      return;
    }

    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleContinue} className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl ${compact ? "min-h-0 border-0 px-1 py-2" : "min-h-[22rem] sm:min-h-96 border border-foreground/8 bg-card card-inset"}`}>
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
        className="relative h-1 shrink-0 overflow-hidden rounded-full bg-foreground/10"
      >
        <div
          className="brand-fill h-full origin-left motion-safe:transition-transform motion-safe:duration-300"
          style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
        />
      </div>

      <div
        key={step}
        className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-3 pt-4 pb-1 sm:gap-4 sm:pt-5 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200 ${backward ? "motion-safe:slide-in-from-left-2" : "motion-safe:slide-in-from-right-2"}`}
      >
        <div className="grid size-12 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-blue">
          <StepIcon aria-hidden className="size-6" />
        </div>
        <div className="w-full min-w-0 space-y-1.5 px-1">
          <h3
            ref={(element) => {
              if (element && shouldFocus.current) {
                shouldFocus.current = false;
                element.focus({ preventScroll: true });
              }
            }}
            tabIndex={-1}
            className="font-display text-xl font-semibold leading-normal break-words outline-none sm:text-2xl"
          >
            {title}
          </h3>
          <p id={hintId} className="max-w-xs text-sm text-muted-foreground">{hint}</p>
        </div>

        {step < 2 ? (
          <div className="grid w-full max-w-xs gap-2">
            {step === 0 ? REASONS.map(({ label, subject: option, icon: Icon }) => (
              <Button key={option} type="button" variant="outline" size="lg" className="h-auto min-h-11 whitespace-normal break-words py-2 leading-snug [&_svg]:shrink-0" aria-pressed={subject === option} onClick={() => {
                setSubject(option);
                goToStep(1);
              }}>
                <Icon aria-hidden /> {label}
              </Button>
            )) : CHANNELS.map(({ label, icon: Icon }) => (
              <Button key={label} type="button" variant="outline" size="lg" className="h-auto min-h-11 whitespace-normal break-words py-2 leading-snug [&_svg]:shrink-0" onClick={() => {
                setChannel(label);
                goToStep(2);
              }}>
                <Icon aria-hidden /> {label}
              </Button>
            ))}
          </div>
        ) : (
          <div className="flex w-full max-w-xs flex-col gap-3">
            {lastStep ? (
              <>
                <Input aria-label="WhatsApp number" aria-describedby={hintId} type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+92 300 000 0000" className="text-center" />
                <Button type="button" size="lg" onClick={openConversation}>
                  <Mail aria-hidden /> Share Info
                </Button>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-foreground/15 px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
                <p className="text-xs text-muted-foreground">
                  Share Info opens a draft in {channel === "Email" ? "your email app" : "WhatsApp"} for you to send.
                </p>
              </>
            ) : (
              <>
                <Input aria-label="Your name" aria-describedby={nameError ? errorId : hintId} aria-invalid={nameError} autoComplete="name" required value={name} onChange={(event) => {
                  setName(event.target.value);
                  setNameError(false);
                }} placeholder="Your name" className="text-center" />
                {nameError && <p id={errorId} role="alert" className="text-sm text-destructive">Enter your name to continue.</p>}
                <Button type="submit" size="lg">Continue <ArrowRight aria-hidden /></Button>
              </>
            )}
          </div>
        )}

      </div>
    </form>
  );
}
