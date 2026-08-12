"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface BootScreenProps {
  playerName: string;
  level: string;
  playerClass: string;
  onComplete: () => void;
}

export default function BootScreen({ playerName, level, playerClass, onComplete }: BootScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const idRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const glitchRef = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);

  useGSAP(
    () => {
      const typeLine = (el: HTMLElement | null, text: string, duration: number) => {
        if (!el) return gsap.timeline();
        const proxy = { chars: 0 };
        return gsap.to(proxy, {
          chars: text.length,
          duration,
          ease: "none",
          onUpdate: () => {
            el.textContent = text.slice(0, Math.floor(proxy.chars));
          },
        });
      };

      const tl = gsap.timeline({ delay: 0.2 });

      tl.add(typeLine(line1Ref.current, "SYSTEM INITIALIZATION...", 0.9))
        .to(line1Ref.current, { opacity: 0.4, duration: 0.08, repeat: 3, yoyo: true }, "+=0.1")
        .set(glitchRef.current, { opacity: 1 })
        .to(glitchRef.current, { opacity: 0, duration: 0.35, ease: "power2.out" })
        .add(typeLine(line2Ref.current, "PLAYER PROFILE DETECTED", 0.7), "-=0.1")
        .fromTo(
          idRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "+=0.15"
        )
        .fromTo(
          btnRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "+=0.1"
        );
    },
    { scope: rootRef }
  );

  const handleInitialize = () => {
    if (exiting) return;
    setExiting(true);
    const tl = gsap.timeline({
      onComplete,
    });
    tl.to(btnRef.current, { opacity: 0, duration: 0.2 })
      .to(
        rootRef.current,
        {
          scale: 1.06,
          opacity: 0,
          filter: "blur(6px)",
          duration: 0.7,
          ease: "power3.inOut",
        },
        "-=0.05"
      );
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void px-6"
      role="dialog"
      aria-label="System initialization"
    >
      <div className="grid-overlay" />
      <div className="relative flex w-full max-w-xl flex-col items-center text-center">
        <div
          ref={glitchRef}
          className="glitch pointer-events-none absolute -top-2 font-mono text-xs uppercase tracking-[0.3em] text-cyan-glow opacity-0"
          data-text="//_CONNECTION_STABILIZED"
          aria-hidden="true"
        >
          {"//_CONNECTION_STABILIZED"}
        </div>

        <div
          ref={line1Ref}
          className="font-mono text-sm text-cyan-glow sm:text-base"
          aria-live="polite"
        />
        <div
          ref={line2Ref}
          className="mt-2 font-mono text-sm text-ink-dim sm:text-base"
        />

        <div
          ref={idRef}
          className="mt-8 border-t border-b border-cyan-glow/20 px-6 py-4 font-display text-lg tracking-widest text-ink-primary opacity-0 sm:text-xl"
        >
          {playerName.toUpperCase()} <span className="text-cyan-glow">|</span> LEVEL {level}{" "}
          <span className="text-cyan-glow">|</span> {playerClass.toUpperCase()}
        </div>

        <button
          ref={btnRef}
          onClick={handleInitialize}
          className="hud-corners text-cyan-glow mt-10 border border-cyan-glow/50 bg-cyan-glow/5 px-8 py-3 font-display text-sm tracking-[0.25em] text-cyan-glow opacity-0 shadow-glow-cyan transition-colors hover:bg-cyan-glow/15 focus-visible:bg-cyan-glow/15"
        >
          [ INITIALIZE PROFILE ]
        </button>
      </div>
    </div>
  );
}
