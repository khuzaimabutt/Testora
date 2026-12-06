import Link from "next/link";
import { Button } from "../ui/button";
import DemoButtons from "@/components/common/DemoButtons";

export default function CallToAction() {
  return (
    <div className="mx-auto max-w-6xl rounded-[2rem] bg-gray-900 px-6 py-14 text-center text-white sm:rounded-[4rem] sm:px-16 sm:py-20">
      <h2 className="font-heading text-4xl font-extrabold sm:text-6xl">Start practising today</h2>
      <p className="mx-auto mt-4 max-w-xl text-gray-300">
        Try the teacher and student views in demo mode, or take a quick sample test. Neither needs an account.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild className="bg-white text-gray-900 hover:bg-gray-200">
          <Link href="/sign-up">Get Started</Link>
        </Button>
        <Button asChild variant="outline" className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-gray-900">
          <Link href="/sample-test">Try a sample test</Link>
        </Button>
        <DemoButtons dark className="w-full items-center [&>div]:justify-center" />
      </div>
    </div>
  );
}
