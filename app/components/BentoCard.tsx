import type { ReactNode } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
};

export function BentoCard({ children, className = "" }: BentoCardProps) {
  return (
    <section
      className={`rounded-3xl border border-[var(--border)] bg-card p-6 shadow-[0_2px_24px_rgba(0,0,0,0.04)] sm:p-8 ${className}`}
    >
      {children}
    </section>
  );
}
