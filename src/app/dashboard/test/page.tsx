import { getPublishedTests, getTestsByUserId, getRole, getUserById } from "@/lib/queries";
import TestCard from "@/components/common/TestCard";
import FilterTest from "@/components/common/test/FilterTest";
import { Button } from "@/components/ui/button";
import { Test } from "@/types/types";
import { aiReady } from "@/lib/ai";
import { auth } from "@clerk/nextjs";

import { Plus } from "lucide-react";
import Link from "next/link";

async function getTests(id: string, role: string) {
  if (role === "instructor") {
    const data = await getTestsByUserId(id);
    return data as Test[];
  } else {
    const data = await getPublishedTests(id);
    return data as Test[];
  }
}

export default async function CreateTestPage() {
  const { userId } = auth();
  const role = await getRole();
  const user = await getUserById(userId as string);

  const tests = await getTests(userId as string, role as string);
  const withAi = role === "instructor" && (await aiReady());

  return (
    <div>
      <div className="flex flex-col justify-between pr-4">
        <div className="flex max-sm:flex-col justify-between">
          <h1 className="display text-4xl text-ink mb-2 sm:mb-10">Tests</h1>
          {
            (role === "instructor" && (
              <div className="mb-4 space-x-2 sm:mb-0">
                {withAi && (
                  <Button asChild variant="secondary">
                    <Link href="/dashboard/chat">
                      <Plus size={24} />
                      Draft with AI
                    </Link>
                  </Button>
                )}
                <Button asChild>
                  <Link href="/dashboard/test/create-test">
                    <Plus size={24} />
                    Create Test
                  </Link>
                </Button>
              </div>
            ))
          }
        
        </div>
        {role && (
          <div className="grid grid-cols-3 gap-4 mb-6 text-center">
            <div className="rounded-md border p-3">
              <p className="text-2xl font-semibold">{tests.length}</p>
              <p className="text-sm text-gray-600">
                {role === "instructor" ? "Total tests" : "Available tests"}
              </p>
            </div>
            <div className="rounded-md border p-3">
              <p className="text-2xl font-semibold">
                {tests.filter((t) => t.published).length}
              </p>
              <p className="text-sm text-gray-600">Live</p>
            </div>
            <div className="rounded-md border p-3">
              <p className="text-2xl font-semibold">
                {tests.filter((t) => !t.published).length}
              </p>
              <p className="text-sm text-gray-600">Draft</p>
            </div>
          </div>
        )}
        {role && (
          <div className="">
            <div>
              <FilterTest
                role={role}
                tests={tests}
                username={user?.name as string}
              />
            </div>
          </div>
        )}
      </div>
      {/* <div className="grid xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 gap-4">
        {tests?.map((test) => {
          if (role === "student" && !test.published) return;
          return (
            <TestCard
              key={test.id}
              id={test.id}
              userId={test.userId}
              title={test.title}
              instructor={
                role !== "student"
                  ? (user?.name as string)
                  : (test?.user?.name as string)
              }
              description={test.description as string}
              duration={test.duration}
              startAt={test.startAt}
              role={role as string}
              published={test.published}
              isPurchased={test.purchased}
              price={test.price}
            />
          );
        })}
      </div> */}
    </div>

    // <form action={testhandler}>
    //   <input type="text" name="testname" placeholder="Test Name" />
    //   <input type="file" name="file" />
    //   <button type="submit">Upload</button>
    // </form>
  );
}
