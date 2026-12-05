import type { Metadata } from "next";
import DemoFrame from "@/components/browser-demo/DemoStore";

export const metadata: Metadata = {
  title: "Demo mode | Testora",
  description: "Try the student and teacher views with sample data saved in your browser. No account needed.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <DemoFrame>{children}</DemoFrame>;
}
