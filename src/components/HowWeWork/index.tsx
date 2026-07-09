"use client";

import OrangeDecor from "../Common/OrangeDecor";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const steps = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "We start with a no-obligation consultation to understand your business, goals, current challenges, and which platforms you're working with.",
  },
  {
    number: "02",
    title: "Business Audit",
    description:
      "We conduct a thorough audit of your existing store, accounts, listings, and performance data to identify opportunities and gaps.",
  },
  {
    number: "03",
    title: "Strategy & Setup",
    description:
      "We build a tailored strategy and implement the necessary changes, from listing optimization to full store setup or account recovery.",
  },
  {
    number: "04",
    title: "Growth & Optimization",
    description:
      "We monitor performance, run campaigns, and continuously optimize to ensure your store keeps growing with clear, transparent reporting.",
  },
];

const HowWeWork = () => {
  return (
    <section
      id="process"
      className="relative z-10 bg-white py-16 md:py-20 lg:py-24 dark:bg-[#081121]"
    >
      <div className="container">
        <FadeIn>
          <div className="mx-auto mb-14 max-w-3xl text-center md:mb-[72px]">
            <span className="mb-5 inline-flex items-center gap-3 text-sm font-bold tracking-[0.35em] text-orange-500 uppercase">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              How We Work
            </span>
            <h2 className="mb-6 text-4xl leading-tight font-extrabold text-black sm:text-5xl lg:text-6xl dark:text-white">
              Our <span className="text-orange-500">4-Step Process</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600 md:text-xl dark:text-slate-400">
              A clear, structured approach from the first conversation to
              measurable growth results.
            </p>
          </div>
        </FadeIn>

        <StaggerGrid className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="absolute top-[72px] left-[12%] hidden h-px w-[76%] bg-orange-500/25 xl:block" />

          {steps.map((step) => (
            <StaggerItem
              key={step.number}
              className="relative rounded-2xl border border-gray-200 bg-white px-7 py-10 text-center shadow-[0_18px_45px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-dark dark:shadow-[0_18px_45px_rgba(0,0,0,0.22)]"
            >
              <div className="relative z-10 mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-2xl font-extrabold text-white shadow-[0_14px_28px_rgba(249,115,22,0.35)]">
                {step.number}
              </div>
              <h3 className="mb-5 text-xl font-bold text-black dark:text-white">
                {step.title}
              </h3>
              <p className="text-base leading-7 text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
      <OrangeDecor variant="left" />
    </section>
  );
};

export default HowWeWork;
