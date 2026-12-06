import About from "@/components/layout/About";
import CallToAction from "@/components/layout/CallToAction";
import TrustRow from "@/components/layout/TrustRow";
import FeatureTest from "@/components/layout/FeatureTest";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/layout/Hero";
import HomeNav from "@/components/layout/HomeNav";
import MiniQuestion from "@/components/layout/MiniQuestion";
import Steps from "@/components/layout/Steps";
import Reveal from "@/components/motion/Reveal";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <section>
        <HomeNav />
      </section>
      <section className="pb-16 px-0 sm:pb-24">
        <Hero />
      </section>
      <section className="px-4 pb-16 sm:px-6 sm:pb-24">
        <Reveal>
          <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-[2rem] bg-gradient-to-br from-red-100 via-orange-50 to-violet-100 p-6 sm:rounded-[3rem] sm:p-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-700">Try it right here</p>
              <h2 className="mt-3 font-heading text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
                One question. Fifteen seconds.
              </h2>
              <p className="mt-4 text-lg text-gray-800">
                No sign-up and nothing saved. This is the same timed format as a full test.
              </p>
            </div>
            <MiniQuestion />
          </div>
        </Reveal>
      </section>
      <section className="px-3 pb-16 sm:px-6 sm:pb-24">
        <Reveal>
          <Steps />
        </Reveal>
      </section>
      <section className="pb-16 sm:pb-24">
        <Reveal>
          <TrustRow />
        </Reveal>
      </section>
      <section id="about-us" className="px-5 pb-16 sm:px-16 sm:pb-24">
        <Reveal>
          <About />
        </Reveal>
      </section>
      <section id="feature-test" className="px-5 pb-16 sm:px-16 sm:pb-24">
        <Reveal>
          <FeatureTest />
        </Reveal>
      </section>
      <section className="px-4 pb-16 sm:pb-24">
        <Reveal>
          <CallToAction />
        </Reveal>
      </section>
      <section>
        <Reveal>
          <Footer />
        </Reveal>
      </section>
    </main>
  );
}
