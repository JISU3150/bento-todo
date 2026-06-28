import { Dashboard } from "./components/Dashboard";
import { Header } from "./components/Header";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col font-sans">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Dashboard />
      </main>
    </div>
  );
}
