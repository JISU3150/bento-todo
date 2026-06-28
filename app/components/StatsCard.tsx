import { BentoCard } from "./BentoCard";

type Stat = {
  label: string;
  value: string;
  unit: string;
};

type StatsCardProps = {
  className?: string;
  stats: Stat[];
};

export function StatsCard({ className, stats }: StatsCardProps) {
  return (
    <BentoCard className={className}>
      <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        통계
      </h2>
      <p className="mt-1 text-sm text-muted">이번 주 활동 요약</p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-foreground/[0.03] px-4 py-4 sm:px-5 sm:py-5"
          >
            <p className="text-xs text-muted sm:text-sm">{stat.label}</p>
            <p className="mt-2 flex items-baseline gap-0.5">
              <span className="text-2xl font-semibold tracking-tight text-foreground transition-all duration-500 sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-sm text-muted">{stat.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
