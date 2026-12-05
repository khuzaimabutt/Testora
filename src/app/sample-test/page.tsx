import type { Metadata } from "next";
import SampleTest from "@/components/common/SampleTest";

export const metadata: Metadata = {
  title: "Sample test | Testora",
  description: "Try a short timed sample test with an instant score. No sign-up needed.",
};

export default function SampleTestPage() {
  return <SampleTest />;
}
