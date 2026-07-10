"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import OrangeDecor from "../Common/OrangeDecor";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const skills = [
  {
    title: "Amazon Management",
    label: "Amazon Management",
    percent: 100,
  },
  {
    title: "Walmart Management",
    label: "Walmart Management",
    percent: 100,
  },
  {
    title: "eBay Management",
    label: "eBay Management",
    percent: 100,
  },
  {
    title: "Shopify Management",
    label: "Shopify Management",
    percent: 100,
  },
  {
    title: "TikTok Shop Management",
    label: "TikTok Shop Management",
    percent: 100,
  },
  {
    title: "E-Commerce Management",
    label: "E-commerce Management",
    percent: 100,
  },
];

const OurValue = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gray-50 py-16 md:py-20 lg:py-24 dark:bg-bg-color-dark"
    >
      <div className="absolute inset-0 opacity-45 dark:opacity-10">
        <div className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(125deg,transparent_0%,transparent_28%,rgba(255,255,255,0.85)_28.2%,transparent_28.8%,transparent_100%),linear-gradient(36deg,transparent_0%,transparent_42%,rgba(255,255,255,0.85)_42.2%,transparent_42.8%,transparent_100%),radial-gradient(circle_at_8%_8%,rgba(249,115,22,0.22)_0_10px,transparent_11px),radial-gradient(circle_at_34%_24%,rgba(249,115,22,0.14)_0_8px,transparent_9px),radial-gradient(circle_at_44%_78%,rgba(249,115,22,0.18)_0_11px,transparent_12px)]" />
      </div>

      <div className="relative z-10 container">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] xl:gap-16">
          <div>
            <FadeIn>
              <span className="mb-7 block text-sm font-semibold tracking-[0.28em] text-orange-500 uppercase">
                Our Value
              </span>

              <h2 className="mb-8 max-w-3xl text-4xl leading-tight font-extrabold text-black sm:text-5xl dark:text-white">
                We provide smart eCommerce solutions tailored to your
                business.
              </h2>

              <p className="mb-10 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Our goal is to help brands grow online, boost sales, and
                deliver seamless experiences for every customer.
              </p>
            </FadeIn>

            <StaggerGrid className="max-w-2xl space-y-6">
              {skills.map((skill) => (
                <StaggerItem key={skill.title}>
                  <div className="mb-2 text-lg font-semibold text-black dark:text-white">
                    {skill.title}
                  </div>
                  <div className="h-5 overflow-hidden rounded-full bg-slate-300/70 dark:bg-slate-700">
                    <div
                      className="flex h-full items-center justify-between rounded-full bg-orange-500 px-4 text-sm font-bold text-white transition-[width] duration-[1400ms] ease-out"
                      style={{
                        width: animateBars ? `${skill.percent}%` : "0%",
                      }}
                    >
                      <span className="truncate">{skill.label}</span>
                      <span className="pl-3">{skill.percent}%</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>

            <FadeIn>
              <Link
                href="/contact"
                className="mt-8 inline-flex rounded-full bg-primary px-8 py-3.5 font-semibold text-white transition hover:bg-primary/90"
              >
                Meet Our Team
              </Link>
            </FadeIn>
          </div>

          <FadeIn direction="right">
            <div className="overflow-hidden rounded-[28px] shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
              <Image
                src="/images/video/stat.jpg"
                alt="Team planning eCommerce growth strategy"
                width={1000}
                height={650}
                className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
              />
            </div>
          </FadeIn>
        </div>
      </div>
      <OrangeDecor variant="right" />
    </section>
  );
};

export default OurValue;
