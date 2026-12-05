import { getAllPublishedTests,} from "@/actions/test";
import TestCard from "../common/TestCard";
import Reveal from "../motion/Reveal";

// The database can be slow or down. Never let that block or blank the page:
// give it a short time, then fall back to static sample content.
async function loadTests() {
  try {
    const result = await Promise.race([
      getAllPublishedTests(),
      new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 2500)),
    ]);
    return result ?? [];
  } catch {
    return [];
  }
}

const SAMPLE_CARDS = [
  { title: "General knowledge sample test", detail: "5 questions, 3 minutes, instant score" },
  { title: "Create your own tests", detail: "Teachers write questions or draft them with AI, then publish" },
  { title: "Review every answer", detail: "Students see correct answers and explanations after each attempt" },
];

const FeatureTest = async () => {
  const tests = await loadTests();
  const published = tests.filter((t) => t.published);
  return (
    <section id="tests" className="max-container max-sm:mt-12">
      <div className="flex flex-col gap-5">
        <p className="text-4xl font-bold font-heading">
          Our <span className="text-primary">Popular</span> Tests
        </p>
        <p className="lg:max-w-lg text-gray-500">
            Enhance your exam readiness with our curated selection of practice tests. 
          Explore our wide range of subjects and find the perfect tests to challenge your 
          knowledge and sharpen your skills.
        </p>

        <div
          className="flex gap-5 mt-16 overflow-x-auto snap-x snap-mandatory pb-4 -mx-8 px-8 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-14 md:overflow-visible"
        >
          {published.length === 0 &&
            SAMPLE_CARDS.map((c, i) => (
              <div
                key={c.title}
                className="w-[82%] shrink-0 snap-start rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:w-auto"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                  {i === 0 ? "Try it now" : "How it works"}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-gray-900">{c.title}</h3>
                <p className="mt-2 text-gray-700">{c.detail}</p>
                {i === 0 && (
                  <a
                    href="/sample-test"
                    className="mt-5 inline-flex h-10 items-center rounded-xl bg-gray-900 px-5 font-semibold text-white hover:bg-black"
                  >
                    Try a sample test
                  </a>
                )}
              </div>
            ))}
          {tests.map((test, index) => {
            if ("student" === "student" && !test.published) return;
            if (index > 5) return;
            return (
              <Reveal key={test.id} delay={(index % 3) * 90} className="w-[82%] shrink-0 snap-start md:w-auto">
              <TestCard
                id={test.id}
                userId={test.userId}
                title={test.title}
                instructor={test?.user?.name as string}
                description={test.description as string}
                duration={test.duration}
                startAt={test.startAt}
                role={'student' as string}
                published={test.published}
                isPurchased={false}
                price={test.price}
              />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureTest;
