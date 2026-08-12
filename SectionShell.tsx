import { ReactNode } from "react";

interface SectionShellProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accentClass?: string;
  children: ReactNode;
}

export default function SectionShell({
  id,
  index,
  eyebrow,
  title,
  subtitle,
  accentClass = "text-cyan-glow",
  children,
}: SectionShellProps) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <div className="mb-10 md:mb-14">
        <div className={`flex items-center gap-3 font-mono text-xs ${accentClass} label-tag`}>
          <span className="opacity-70">{index}</span>
          <span className="h-px w-8 bg-current opacity-50" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-primary sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-2xl font-body text-base text-ink-dim sm:text-lg">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}
