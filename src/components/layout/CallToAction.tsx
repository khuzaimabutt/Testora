import Link from "next/link";
import { Button } from "../ui/button";
import DemoButtons from "@/components/common/DemoButtons";

export default function CallToAction() {
  return (
    <div className="mx-auto max-w-6xl rounded-3xl bg-gray-900 px-8 py-14 text-center text-white sm:px-16">
      <h2 className="font-heading text-3xl font-bold sm:text-4xl">Start practising today</h2>
      <p className="mx-auto mt-4 max-w-xl text-gray-300">
        Create an account for your own tests, try a sample test with no sign-up, or use the teacher and student demos when they are available.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild className="bg-white text-gray-900 hover:bg-gray-200">
          <Link href="/sign-up">Get Started</Link>
        </Button>
        <Button asChild variant="outline" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-gray-900">
          <Link href="/sample-test">Try a sample test</Link>
        </Button>
        <DemoButtons dark />
      </div>
    </div>
  );
}
