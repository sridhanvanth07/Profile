"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Trophy, Hammer, Compass, Check } from "lucide-react";
import SectionShell from "./SectionShell";
import type { Achievement, CurrentMission } from "@/lib/types";

const ICONS = { trophy: Trophy, hammer: Hammer, compass: Compass };

const ACCENT_TEXT: Record<string, string> = {
  cyan: "text-cyan-glow",
  violet: "text-violet-glow",
  amber: "text-amber-glow",
};
const ACCENT_BORDER: Record<string, string> = {
  cyan: "border-cyan-glow/40",
  violet: "border-violet-glow/40",
  amber: "border-amber-glow/40",
};
const ACCENT_SHADOW: Record<string, string> = {
  cyan: "shadow-glow-cyan",
  violet: "shadow-glow-violet",
  amber: "shadow-glow-amber",
};

export default function Achievements({
  achievements,
  mission,
}: {
  achievements: Achievement[];
  mission: CurrentMission;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [checked, setChecked] = useState<boolean[]>(() => mission.checklist.map(() => false));

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".achievement-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
            delay: i * 0.12,
            scrollTrigger: { trigger: card, start: "top 88%", toggleActions: "play none none reverse" },
          }
        );
      });

      gsap.fromTo(
        ".mission-item",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".mission-panel", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
    },
    { scope: rootRef }
  );

  const toggle = (i: number) => {
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  };

  return (
    <div ref={rootRef}>
      <SectionShell
        id="achievements"
        index="04"
        eyebrow="Progress Log"
        title="Achievements & Current Mission"
        subtitle="Unlocked milestones, and what's actively in progress."
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-4 lg:col-span-2">
            {achievements.map((a) => {
              const Icon = ICONS[a.icon];
              return (
                <div
                  key={a.id}
                  className={`achievement-card glass-panel flex items-center gap-4 border-l-2 p-4 ${ACCENT_BORDER[a.accent]}`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center border ${ACCENT_BORDER[a.accent]} ${ACCENT_TEXT[a.accent]} ${ACCENT_SHADOW[a.accent]}`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] label-tag text-ink-faint">Achievement Unlocked</div>
                    <div className="font-display text-base font-semibold text-ink-primary">{a.title}</div>
                    <div className="font-body text-sm text-ink-dim">{a.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mission-panel glass-panel hud-corners text-amber-glow p-6 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold tracking-wide text-ink-primary">
                {mission.title}
              </h3>
              <span className="font-mono text-[10px] label-tag text-amber-glow">IN PROGRESS</span>
            </div>
            <p className="mt-1 font-mono text-xs text-ink-faint">Active objectives — tap to mark focus</p>

            <ul className="mt-5 space-y-2.5">
              {mission.checklist.map((item, i) => (
                <li key={item} className="mission-item">
                  <button
                    onClick={() => toggle(i)}
                    aria-pressed={checked[i]}
                    className="flex w-full items-center gap-3 border border-ink-faint/20 px-4 py-2.5 text-left transition-colors hover:border-amber-glow/40"
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                        checked[i] ? "border-amber-glow bg-amber-glow/20 text-amber-glow" : "border-ink-faint/40 text-transparent"
                      }`}
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span
                      className={`font-body text-sm sm:text-base ${checked[i] ? "text-ink-dim line-through decoration-amber-glow/50" : "text-ink-primary"}`}
                    >
                      {item}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
