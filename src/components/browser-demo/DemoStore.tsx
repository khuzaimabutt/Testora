"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "@/components/layout/Wordmark";
import { emptyState, loadState, saveState, STORAGE_KEY, type DemoState } from "@/lib/browser-demo/store";

type Store = { state: DemoState; update: (fn: (s: DemoState) => DemoState) => void };

const Ctx = createContext<Store | null>(null);

export function useDemoStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useDemoStore must be used inside DemoFrame");
  return c;
}

const NAV = [
  { href: "/demo", label: "Overview" },
  { href: "/demo/student", label: "Student" },
  { href: "/demo/teacher", label: "Teacher" },
];

export default function DemoFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<DemoState>(emptyState);
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const latest = useRef(state);

  useEffect(() => {
    const read = () => {
      latest.current = loadState();
      setState(latest.current);
      setReady(true);
    };
    read();
    const sync = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) read();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const update = useCallback((fn: (s: DemoState) => DemoState) => {
    latest.current = fn(latest.current);
    setSaveFailed(!saveState(latest.current));
    setState(latest.current);
  }, []);

  function clearAll() {
    if (window.confirm("Delete the tests you created and your attempt history from this browser?")) {
      update(() => emptyState());
    }
  }

  return (
    <Ctx.Provider value={{ state, update }}>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <p role="note" className="bg-amber-300 px-4 py-2 text-center text-xs font-semibold text-gray-900 sm:text-sm">
          Demo mode: sample data, saved in this browser. No account needed.
        </p>
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-4">
            <Link href="/" aria-label="Testora home">
              <Wordmark />
            </Link>
            <div className="flex items-center gap-4 text-sm font-semibold">
              <button onClick={clearAll} className="underline-offset-4 hover:underline">
                Clear demo data
              </button>
              <Link href="/" className="underline-offset-4 hover:underline">
                Exit demo
              </Link>
            </div>
          </div>
          <nav aria-label="Demo views" className="mx-auto flex max-w-3xl gap-2 px-5 pb-3">
            {NAV.map((n) => {
              const on = n.href === "/demo" ? pathname === n.href : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={on ? "page" : undefined}
                  className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold ${
                    on ? "border-gray-900 bg-gray-900 text-white" : "border-gray-300 bg-white hover:border-gray-600"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
        </header>
        {saveFailed && (
          <p role="alert" className="bg-red-100 px-4 py-2 text-center text-sm font-semibold text-red-900">
            This browser is blocking storage, so changes will be lost when you leave the page.
          </p>
        )}
        <main className="mx-auto max-w-3xl space-y-6 px-5 py-8">
          {ready ? children : <p role="status">Loading demo data...</p>}
        </main>
      </div>
    </Ctx.Provider>
  );
}
