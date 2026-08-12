"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { X, Github, ExternalLink, Target } from "lucide-react";
import SectionShell from "./SectionShell";
import type { Quest } from "@/lib/types";

function QuestModal({ quest, onClose }: { quest: Quest; onClose: () => void }) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
    gsap.fromTo(
      modalRef.current,
      { opacity: 0, scale: 0.94, y: 16 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
    );
  }, []);

  const handleClose = () => {
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(modalRef.current, { opacity: 0, scale: 0.96, y: 10, duration: 0.25, ease: "power2.in" }).to(
      backdropRef.current,
      { opacity: 0, duration: 0.2 },
      "-=0.15"
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Mission briefing: ${quest.title}`}
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel hud-corners text-cyan-glow max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] label-tag text-cyan-glow">
              QUEST #{quest.id.replace("Q", "")} {"//"} MISSION BRIEFING
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink-primary sm:text-3xl">
              {quest.title}
            </h3>
            <div className="mt-1 font-mono text-xs text-ink-dim">{quest.category}</div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close mission briefing"
            className="shrink-0 border border-ink-faint/30 p-2 text-ink-dim transition-colors hover:border-cyan-glow/50 hover:text-cyan-glow"
          >
            <X size={16} />
          </button>
        </div>

        <span className="mt-4 inline-block border border-cyan-glow/40 bg-cyan-glow/10 px-3 py-1 font-mono text-[10px] label-tag text-cyan-glow">
          STATUS: {quest.status}
        </span>

        <div className="mt-6 space-y-5 font-body text-sm leading-relaxed text-ink-dim sm:text-base">
          <div>
            <div className="font-mono text-[10px] label-tag text-ink-faint">Overview</div>
            <p className="mt-1">{quest.overview}</p>
          </div>
          <div>
            <div className="font-mono text-[10px] label-tag text-ink-faint">
              {quest.objective ? "Objective" : "Problem"}
            </div>
            <p className="mt-1">{quest.objective ?? quest.problem}</p>
          </div>
          <div>
            <div className="font-mono text-[10px] label-tag text-ink-faint">Technologies Used</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {quest.technologies.map((t) => (
                <span
                  key={t}
                  className="border border-ink-faint/30 px-2.5 py-1 font-mono text-[11px] text-ink-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] label-tag text-ink-faint">Key Functionality</div>
            <ul className="mt-2 space-y-1.5">
              {quest.functionality.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Target size={13} className="mt-1 shrink-0 text-cyan-glow" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] label-tag text-ink-faint">What I Learned</div>
            <p className="mt-1">{quest.learned}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={quest.links.github}
            className="flex items-center gap-2 border border-ink-faint/30 px-4 py-2 font-mono text-xs text-ink-primary transition-colors hover:border-cyan-glow/50 hover:text-cyan-glow"
          >
            <Github size={14} /> Repository
          </a>
          <a
            href={quest.links.demo}
            className="flex items-center gap-2 border border-ink-faint/30 px-4 py-2 font-mono text-xs text-ink-primary transition-colors hover:border-cyan-glow/50 hover:text-cyan-glow"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function QuestLog({ quests }: { quests: Quest[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeQuest, setActiveQuest] = useState<Quest | null>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".quest-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            delay: i * 0.06,
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
          }
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <SectionShell
        id="quests"
        index="03"
        eyebrow="Projects"
        title="Quest Log"
        subtitle="Completed missions — click a card for the full briefing."
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {quests.map((quest) => (
            <button
              key={quest.id}
              onClick={() => setActiveQuest(quest)}
              className="quest-card group glass-panel hud-corners text-cyan-glow relative overflow-hidden p-6 text-left transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-glow/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="flex items-center justify-between font-mono text-[10px] label-tag text-cyan-glow">
                <span>QUEST #{quest.id.replace("Q", "")}</span>
                <span className="border border-cyan-glow/40 px-2 py-0.5 text-cyan-glow">
                  {quest.status}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-primary sm:text-2xl">
                {quest.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-ink-dim">{quest.category}</p>
              <p className="mt-4 font-body text-sm leading-relaxed text-ink-dim">{quest.overview}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {quest.technologies.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="border border-ink-faint/30 px-2 py-0.5 font-mono text-[10px] text-ink-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 font-mono text-[11px] text-cyan-glow opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Target size={13} /> VIEW MISSION BRIEFING
              </div>

              {/* HUD targeting corner accents on hover */}
              <span className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-cyan-glow opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <span className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-cyan-glow opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-cyan-glow opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-cyan-glow opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </SectionShell>

      {activeQuest && <QuestModal quest={activeQuest} onClose={() => setActiveQuest(null)} />}
    </div>
  );
}
