import { BentoCard } from "./BentoCard";

type ProgressCardProps = {
  className?: string;
  completed: number;
  total: number;
  percentage: number;
};

export function ProgressCard({
  className,
  completed,
  total,
  percentage,
}: ProgressCardProps) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <BentoCard className={`flex flex-col ${className}`}>
      <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        진행률
      </h2>
      <p className="mt-1 text-sm text-muted">오늘의 목표 달성 현황</p>

      <div className="mt-auto flex flex-1 flex-col items-center justify-center pt-8 pb-2">
        <div className="relative">
          <svg
            className="-rotate-90"
            width="140"
            height="140"
            viewBox="0 0 140 140"
            aria-hidden
          >
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-foreground/[0.06]"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="text-accent transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-semibold tracking-tight text-foreground transition-all duration-500">
              {percentage}%
            </span>
            <span className="mt-0.5 text-xs text-muted">완료</span>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          <span className="font-medium text-foreground">{completed}</span>
          {" / "}
          {total} 완료
        </p>
      </div>
    </BentoCard>
  );
}
