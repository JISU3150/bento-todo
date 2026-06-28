import { BentoCard } from "./BentoCard";
import type { Task } from "../lib/tasks";

type TodayTasksCardProps = {
  className?: string;
  tasks: Task[];
  onToggle: (id: number) => void;
};

export function TodayTasksCard({
  className,
  tasks,
  onToggle,
}: TodayTasksCardProps) {
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <BentoCard className={className}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            오늘 할 일
          </h2>
          <p className="mt-1 text-sm text-muted">
            {remaining}개 남음 · 총 {tasks.length}개
          </p>
        </div>
        <button
          type="button"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-medium text-white transition-opacity hover:opacity-90"
          aria-label="할 일 추가"
        >
          +
        </button>
      </div>

      <ul className="mt-6 space-y-2">
        {tasks.map((task) => (
          <li key={task.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={task.done}
              onClick={() => onToggle(task.id)}
              className="group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-foreground/[0.03]"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  task.done
                    ? "border-accent"
                    : "border-foreground/30 group-hover:border-foreground/50"
                }`}
                aria-hidden
              >
                {task.done && (
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                )}
              </span>
              <span
                className={`flex-1 text-sm sm:text-base ${
                  task.done
                    ? "text-muted line-through"
                    : "text-foreground"
                }`}
              >
                {task.title}
              </span>
              <span className="rounded-full bg-foreground/[0.05] px-2.5 py-0.5 text-xs text-muted">
                {task.tag}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
