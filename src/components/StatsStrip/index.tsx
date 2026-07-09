"use client";

import { useEffect, useRef, useState } from "react";
import { StaggerGrid, StaggerItem } from "../Common/Motion";

const stats = [
  {
    value: 50,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    value: 5,
    suffix: "+",
    label: "Years of Expertise",
  },
  {
    value: 8,
    suffix: "+",
    label: "Countries Served",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
  },
];

const CountUpNumber = ({
  value,
  suffix,
  start,
}: {
  value: number;
  suffix: string;
  start: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrame: number;
    const duration = 1400;
    const startedAt = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(value * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const StatsStrip = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-primary py-8 md:py-10"
    >
      <div className="container">
        <StaggerGrid className="grid grid-cols-1 divide-y divide-white/25 text-center sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="px-6 py-5 sm:py-4">
              <div className="mb-3 text-4xl leading-none font-extrabold text-white md:text-5xl">
                <CountUpNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  start={startCount}
                />
              </div>
              <p className="text-base font-semibold text-white/90 md:text-lg">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default StatsStrip;
