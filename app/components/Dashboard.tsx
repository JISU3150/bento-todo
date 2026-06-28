"use client";

import { useState } from "react";
import { getTaskProgress, getTaskStats, initialTasks } from "../lib/tasks";
import { ProgressCard } from "./ProgressCard";
import { StatsCard } from "./StatsCard";
import { TodayTasksCard } from "./TodayTasksCard";

export function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);

  const progress = getTaskProgress(tasks);
  const stats = getTaskStats(tasks);

  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto] lg:gap-5">
      <TodayTasksCard
        className="md:col-span-2 lg:col-span-2 lg:row-span-2"
        tasks={tasks}
        onToggle={toggleTask}
      />
      <ProgressCard
        className="lg:col-span-1"
        completed={progress.completed}
        total={progress.total}
        percentage={progress.percentage}
      />
      <StatsCard className="md:col-span-2 lg:col-span-1" stats={stats} />
    </div>
  );
}
