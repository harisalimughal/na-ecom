"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import OrangeDecor from "../Common/OrangeDecor";
import Marquee from "../Common/Marquee";
import SectionTitle from "../Common/SectionTitle";
import { StaggerItem } from "../Common/Motion";

const statCards = ["Stat 1", "Stat 2", "Stat 3", "Stat 4"];

const statImages = ["/images/stats/1000312069.jpg"];

const StatsGallery = () => {
  const [selectedStat, setSelectedStat] = useState<{
    title: string;
    imageSrc: string;
  } | null>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedStat(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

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
          {statCards.map((card, index) => {
            const imageSrc = statImages[index % statImages.length];

            return (
              <div
                key={card}
                className="w-[280px] shrink-0 sm:w-[340px] lg:w-[380px]"
              >
                <StaggerItem className="group border-primary/40 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 relative overflow-hidden rounded-2xl border border-dashed shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(249,115,22,0.14)]">
                  <button
                    type="button"
                    onClick={() => setSelectedStat({ title: card, imageSrc })}
                    className="relative block aspect-[5/5] w-full overflow-hidden text-left"
                    aria-label={`Open ${card}`}
                  >
                    <Image
                      src={imageSrc}
                      alt={card}
                      fill
                      className="object-cover transition duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05)_0%,rgba(15,23,42,0.72)_100%)] transition-opacity duration-500 group-hover:opacity-80" />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                      <span className="mb-3 inline-flex text-sm font-semibold tracking-[0.25em] text-orange-300 uppercase">
                        {card}
                      </span>
                      <h3 className="text-2xl font-bold text-white">
                        Tap to zoom
                      </h3>
                    </div>
                  </button>
                </StaggerItem>
              </div>
            );
          })}
        </Marquee>
      </div>

      {selectedStat && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedStat(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStat(null)}
              className="absolute top-4 right-4 z-20 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              Close
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={selectedStat.imageSrc}
                alt={selectedStat.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 90vw"
                priority
              />
            </div>
            <div className="border-t border-white/10 px-6 py-4 text-white">
              <p className="text-sm font-semibold tracking-[0.25em] text-orange-300 uppercase">
                {selectedStat.title}
              </p>
            </div>
          </div>
        </div>
      )}

      <OrangeDecor variant="both" />
    </section>
  );
};

export default StatsGallery;
