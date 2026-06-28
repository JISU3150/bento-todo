export type Task = {
  id: number;
  title: string;
  done: boolean;
  tag: string;
};

export const initialTasks: Task[] = [
  { id: 1, title: "프로젝트 기획안 정리", done: true, tag: "업무" },
  { id: 2, title: "디자인 시스템 검토", done: true, tag: "디자인" },
  { id: 3, title: "운동 30분", done: false, tag: "건강" },
  { id: 4, title: "독서 20페이지", done: false, tag: "취미" },
  { id: 5, title: "이메일 회신", done: false, tag: "업무" },
];

const WEEKLY_BASE_COMPLETED = 10;

export function getTaskProgress(tasks: Task[]) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { total, completed, remaining: total - completed, percentage };
}

export function getTaskStats(tasks: Task[]) {
  const { completed, remaining, percentage } = getTaskProgress(tasks);
  const allDone = tasks.length > 0 && remaining === 0;

  return [
    { label: "이번 주 완료", value: String(WEEKLY_BASE_COMPLETED + completed), unit: "개" },
    { label: "연속 달성", value: String(allDone ? 6 : 5), unit: "일" },
    { label: "평균 완료율", value: String(percentage), unit: "%" },
    {
      label: "집중 시간",
      value: (completed * 0.5).toFixed(1),
      unit: "h",
    },
  ];
}
