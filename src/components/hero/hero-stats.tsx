"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { STATS } from "@/lib/data";
import { CountUp } from "./count-up";

export function HeroStats() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative z-2 flex shrink-0 items-stretch border-t border-foreground/6 bg-bg/75 backdrop-blur-md">
      <div className="min-w-0 flex-1" role="region" aria-label="Portfolio stats">
        <div className="overflow-hidden motion-reduce:overflow-x-auto" tabIndex={0}>
          <div
            className="flex w-max animate-marquee motion-safe:[animation-duration:24s]"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {[false, true].map((duplicate) => (
              <ul
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
                className={`flex min-w-[100vw] ${duplicate ? "motion-reduce:hidden" : ""}`}
              >
                {STATS.map((stat) => {
                  const value = Number.parseInt(stat.num, 10);
                  const suffix = stat.suffix || stat.num.replace(/^\d+/, "");
                  return (
                    <li key={stat.label} className="min-w-36 flex-1 border-r border-foreground/8 px-4 py-2.5 sm:min-w-44 sm:py-3">
                      <p className="font-display text-xl font-medium leading-none tracking-tight tabular-nums sm:text-2xl">
                        <span className="sr-only">{value.toLocaleString("en-US")}{suffix}</span>
                        <CountUp value={value} />
                        <span aria-hidden="true" className="text-blue">{suffix}</span>
                      </p>
                      <p className="mt-1 whitespace-nowrap text-xs text-muted-foreground">{stat.label}</p>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Play stats marquee" : "Pause stats marquee"}
        className="grid w-10 shrink-0 place-items-center border-l border-foreground/10 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-reduce:hidden"
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play aria-hidden size={14} /> : <Pause aria-hidden size={14} />}
      </button>
    </div>
  );
}
