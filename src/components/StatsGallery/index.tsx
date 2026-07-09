"use client";

import Image from "next/image";
import OrangeDecor from "../Common/OrangeDecor";
import Marquee from "../Common/Marquee";
import SectionTitle from "../Common/SectionTitle";
import { StaggerGrid, StaggerItem } from "../Common/Motion";

const statCards = [
  "Sales Growth",
  "Marketplace Reach",
  "Campaign Results",
  "Revenue Momentum",
];

const statImage = "/images/stat.png";

const StatsGallery = () => {
  return (
    <section id="stats" className="relative z-10 py-16 md:py-20 lg:py-24">
      <div className="container">
        <SectionTitle
          title="See Our Stats"
          paragraph="A place for performance snapshots, campaign wins, and marketplace growth reports."
          center
          width="650px"
          mb="60px"
        />

        <Marquee speed={32} className="gap-6 sm:gap-8">
          {statCards.map((card, index) => (
            <div
              key={card}
              className="w-[280px] shrink-0 sm:w-[340px] lg:w-[380px]"
            >
              <StaggerItem className="group border-primary/40 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 relative overflow-hidden rounded-2xl border border-dashed shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(249,115,22,0.14)]">
                <div className="relative aspect-[5/5]">
                  <Image
                    src={statImage}
                    alt={card}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05)_0%,rgba(15,23,42,0.72)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                    <span className="mb-3 inline-flex text-sm font-semibold tracking-[0.25em] text-orange-300 uppercase">
                      Stat {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl font-bold text-white">{card}</h3>
                  </div>
                </div>
              </StaggerItem>
            </div>
          ))}
        </Marquee>
      </div>

      <OrangeDecor variant="both" />
    </section>
  );
};

export default StatsGallery;
