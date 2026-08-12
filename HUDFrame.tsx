"use client";

import { useEffect, useState } from "react";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "profile", label: "PROFILE" },
  { id: "skills", label: "SKILLS" },
  { id: "quests", label: "QUESTS" },
  { id: "achievements", label: "MISSION" },
  { id: "roadmap", label: "ROADMAP" },
  { id: "contact", label: "PARTY UP" },
];

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-GB", { hour12: false });
}

export default function HUDFrame({ playerName, level }: { playerName: string; level: string }) {
  const [time, setTime] = useState<string | null>(null);
  const [active, setActive] = useState("profile");

  useEffect(() => {
    setTime(formatTime(new Date()));
    const t = setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => !!el
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Fixed viewport corner brackets */}
      <div className="pointer-events-none fixed inset-4 z-40 hidden sm:block" aria-hidden="true">
        <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-cyan-glow/40" />
        <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-cyan-glow/40" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-cyan-glow/40" />
        <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-cyan-glow/40" />
      </div>

      {/* Top HUD bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 font-mono text-[11px] text-ink-dim sm:px-10">
        <div className="label-tag">
          {playerName.split(" ")[0].toUpperCase()} <span className="text-cyan-glow">{"//"}</span> LV.{level}
        </div>
        <div className="hidden items-center gap-4 sm:flex">
          <span className="label-tag text-cyan-glow">STATUS: ONLINE</span>
          <span suppressHydrationWarning>{time ?? "--:--:--"}</span>
        </div>
      </div>

      {/* Side section nav */}
      <nav
        aria-label="Section navigation"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex md:right-6"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-2"
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={`label-tag font-mono text-[10px] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-cyan-glow opacity-100"
                    : "translate-x-2 text-ink-faint opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`h-2 w-2 rounded-full border transition-all duration-300 ${
                  isActive
                    ? "border-cyan-glow bg-cyan-glow shadow-glow-cyan"
                    : "border-ink-faint bg-transparent group-hover:border-cyan-glow"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
