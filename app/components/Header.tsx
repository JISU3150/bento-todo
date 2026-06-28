function formatToday() {
  return new Intl.DateTimeFormat("ko-KR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted uppercase">
            Bento Todo
          </p>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            오늘도 차분하게
          </h1>
        </div>
        <time
          dateTime={new Date().toISOString().split("T")[0]}
          className="hidden text-sm text-muted sm:block"
        >
          {formatToday()}
        </time>
      </div>
    </header>
  );
}
