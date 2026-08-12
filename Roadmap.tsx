"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SectionShell from "./SectionShell";
import type { RoadmapNode } from "@/lib/types";

const STATE_STYLE: Record<RoadmapNode["state"], { text: string; border: string; dot: string }> = {
  current: { text: "text-cyan-glow", border: "border-cyan-glow", dot: "bg-cyan-glow shadow-glow-cyan" },
  next: { text: "text-violet-glow", border: "border-violet-glow", dot: "bg-violet-glow shadow-glow-violet" },
  future: { text: "text-amber-glow", border: "border-amber-glow", dot: "bg-amber-glow shadow-glow-amber" },
};

export default function Roadmap({ nodes }: { nodes: RoadmapNode[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );

      const items = gsap.utils.toArray<HTMLElement>(".roadmap-node");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 85%", toggleActions: "play none none reverse" },
          }
        );
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      <SectionShell
        id="roadmap"
        index="05"
        eyebrow="Progression Map"
        title="Roadmap"
        subtitle="Where I am, and the path I'm building toward."
      >
        <div ref={trackRef} className="relative pl-10 sm:pl-14">
          <div className="absolute left-[7px] top-1 h-full w-px bg-ink-faint/15 sm:left-[11px]" />
          <div
            ref={lineRef}
            className="absolute left-[7px] top-1 h-full w-px bg-gradient-to-b from-cyan-glow via-violet-glow to-amber-glow shadow-glow-cyan sm:left-[11px]"
          />

          <div className="flex flex-col gap-10">
            {nodes.map((node) => {
              const style = STATE_STYLE[node.state];
              return (
                <div key={node.id} className="roadmap-node relative">
                  <span
                    className={`absolute -left-10 top-1 h-4 w-4 rounded-full border-2 ${style.border} ${style.dot} sm:-left-14`}
                  />
                  <div className={`font-mono text-[11px] label-tag ${style.text}`}>{node.label}</div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink-primary sm:text-2xl">
                    {node.title}
                  </h3>
                  <p className="mt-1 max-w-xl font-body text-sm text-ink-dim sm:text-base">
                    {node.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
