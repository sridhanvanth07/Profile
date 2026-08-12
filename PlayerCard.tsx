"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import type { Player } from "@/lib/types";

export default function PlayerCard({ player }: { player: Player }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        rootRef.current?.querySelectorAll(".pc-reveal") ?? [],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        }
      );

      gsap.fromTo(
        statsRef.current?.querySelectorAll(".stat-fill") ?? [],
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power2.out",
          stagger: 0.15,
          delay: 0.5,
          transformOrigin: "left center",
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} id="profile" className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 pt-32 sm:px-8 md:flex-row md:items-center md:pt-40">
      <div className="grid-overlay -z-10" aria-hidden="true" />

      <div className="pc-reveal flex-1">
        <div className="font-mono text-xs text-cyan-glow label-tag opacity-90">Player Profile // Active Session</div>
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-primary sm:text-5xl md:text-6xl">
          {player.name}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-dim sm:text-sm">
          <span className="text-glow-cyan text-cyan-glow">LEVEL {player.level}</span>
          <span className="text-ink-faint">/</span>
          <span>CLASS: {player.class.toUpperCase()}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {player.status.map((s) => (
            <span
              key={s}
              className="border border-cyan-glow/30 bg-cyan-glow/5 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-cyan-glow"
            >
              {s}
            </span>
          ))}
        </div>

        <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-ink-dim sm:text-lg">
          {player.summary}
        </p>

        <p className="mt-4 font-mono text-xs text-ink-faint">{player.college}</p>
      </div>

      <div ref={statsRef} className="pc-reveal glass-panel hud-corners text-cyan-glow flex w-full flex-col gap-5 p-6 md:w-80">
        <div className="font-mono text-[11px] label-tag text-ink-dim">Core Attributes</div>
        {player.stats.map((stat) => (
          <div key={stat.label}>
            <div className="mb-1.5 flex items-baseline justify-between font-mono text-xs">
              <span className="label-tag text-ink-dim">{stat.label}</span>
              <span className="text-glow-cyan text-sm font-semibold text-cyan-glow">{stat.value}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden bg-ink-faint/20">
              <div className="stat-fill h-full w-full bg-gradient-to-r from-cyan-dim to-cyan-glow shadow-glow-cyan" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
