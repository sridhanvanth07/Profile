"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { Github, Linkedin, Mail } from "lucide-react";
import type { Contact } from "@/lib/types";

export default function PartyUp({ contact }: { contact: Contact }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(".float-btn", {
        y: -6,
        duration: 2.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
      });
    },
    { scope: rootRef }
  );

  const links = [
    { label: "GitHub", href: contact.github, icon: Github },
    { label: "LinkedIn", href: contact.linkedin, icon: Linkedin },
    { label: "Email", href: contact.email, icon: Mail },
  ];

  return (
    <section id="contact" ref={rootRef} className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <div className="glass-panel hud-corners text-cyan-glow relative overflow-hidden px-6 py-14 text-center sm:px-12">
        <div className="grid-overlay" aria-hidden="true" />
        <div className="font-mono text-xs label-tag text-cyan-glow">Co-op Request // Open Channel</div>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl md:text-5xl">
          PARTY UP: {contact.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-body text-base text-ink-dim sm:text-lg">
          Open to connecting on projects, internships, hackathons, or anything worth building together.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="float-btn hud-corners text-cyan-glow flex items-center gap-2 border border-cyan-glow/40 bg-cyan-glow/5 px-6 py-3 font-display text-sm tracking-[0.15em] text-cyan-glow shadow-glow-cyan transition-colors hover:bg-cyan-glow/15"
            >
              <Icon size={16} />
              {label.toUpperCase()}
            </a>
          ))}
        </div>
      </div>

      <footer className="mt-10 text-center font-mono text-[11px] text-ink-faint">
        SRI DHANVANTH // PLAYER PROFILE v1.0 — BUILT WITH NEXT.JS &amp; GSAP
      </footer>
    </section>
  );
}
