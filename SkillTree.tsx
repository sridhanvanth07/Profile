"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionShell from "./SectionShell";
import type { Skill, SkillBranch } from "@/lib/types";

const ACCENT_MAP: Record<string, { text: string; border: string; bg: string; shadow: string }> = {
  cyan: {
    text: "text-cyan-glow",
    border: "border-cyan-glow/40",
    bg: "bg-cyan-glow/10",
    shadow: "shadow-glow-cyan",
  },
  violet: {
    text: "text-violet-glow",
    border: "border-violet-glow/40",
    bg: "bg-violet-glow/10",
    shadow: "shadow-glow-violet",
  },
  amber: {
    text: "text-amber-glow",
    border: "border-amber-glow/40",
    bg: "bg-amber-glow/10",
    shadow: "shadow-glow-amber",
  },
};

const TAG_ACCENT: Record<Skill["tag"], keyof typeof ACCENT_MAP> = {
  LEARNING: "violet",
  BUILDING: "amber",
  PROFICIENT: "cyan",
};

export default function SkillTree({ branches }: { branches: SkillBranch[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Skill | null>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".branch-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            delay: i * 0.05,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: rootRef }
  );

  const handleSelect = (skill: Skill) => {
    setSelected(skill);
    requestAnimationFrame(() => {
      if (!detailRef.current) return;
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 12, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
      );
    });
  };

  return (
    <div ref={rootRef}>
      <SectionShell
        id="skills"
        index="02"
        eyebrow="Technology Stack"
        title="Skill Tree"
        subtitle="Branches of what I know, tagged by where I actually am with them right now."
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {branches.map((branch) => {
            const accent = ACCENT_MAP[branch.accent];
            return (
              <div
                key={branch.id}
                className={`branch-card glass-panel hud-corners ${accent.text} p-6`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-ink-primary">{branch.name}</h3>
                  <span className={`font-mono text-[10px] label-tag ${accent.text}`}>
                    {branch.skills.length} NODES
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {branch.skills.map((skill) => {
                    const tagAccent = ACCENT_MAP[TAG_ACCENT[skill.tag]];
                    const isActive = selected?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => handleSelect(skill)}
                        aria-pressed={isActive}
                        className={`group flex items-center gap-2 border px-3 py-2 font-mono text-xs transition-all duration-200 ${
                          isActive
                            ? `${tagAccent.border} ${tagAccent.bg} ${tagAccent.text}`
                            : "border-ink-faint/30 text-ink-dim hover:border-ink-faint/60 hover:text-ink-primary"
                        }`}
                      >
                        <span>{skill.name}</span>
                        <span className={`text-[9px] label-tag ${tagAccent.text} opacity-80`}>
                          [{skill.tag}]
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 min-h-[110px]">
          {selected && (
            <div
              ref={detailRef}
              className={`glass-panel hud-corners ${ACCENT_MAP[TAG_ACCENT[selected.tag]].text} p-6`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-xl font-semibold text-ink-primary">{selected.name}</h4>
                <span
                  className={`font-mono text-[10px] label-tag ${ACCENT_MAP[TAG_ACCENT[selected.tag]].text}`}
                >
                  STATUS: [{selected.tag}]
                </span>
              </div>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-dim sm:text-base">
                {selected.note}
              </p>
            </div>
          )}
          {!selected && (
            <div className="glass-panel hud-corners flex h-[110px] items-center justify-center border-dashed p-6 font-mono text-xs text-ink-faint label-tag">
              SELECT A NODE TO VIEW DETAILS
            </div>
          )}
        </div>
      </SectionShell>
    </div>
  );
}
