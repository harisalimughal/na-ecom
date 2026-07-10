"use client";

import Image from "next/image";
import { BarChart3, Headphones, ArrowRight, Phone } from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const features = [
  {
    icon: BarChart3,
    title: "Marketplace Growth",
    description:
      "Marketplace optimization, advertising, and performance strategies.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "A reliable team managing your store like an extension of your business.",
  },
];

const AboutUsSection = () => {
  return (
    <section id="about-us" className="py-20 lg:py-28">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <FadeIn direction="left">
            <div className="relative">
              {/* Experience Badge */}
              <div className="absolute -top-8 -left-8 z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full bg-white shadow-2xl dark:bg-slate-800">
                <span className="text-6xl font-bold text-orange-500">5+</span>

                <span className="mt-2 text-center text-xl font-semibold text-slate-900 dark:text-white">
                  Years
                </span>

                <span className="text-center text-xl font-semibold text-slate-900 dark:text-white">
                  Experience
                </span>
              </div>

              {/* Image */}
              <div className="overflow-hidden rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
                <Image
                  src="/images/naecomoffice.png"
                  alt="NA E-commerce Office"
                  width={1200}
                  height={900}
                  className="h-[560px] w-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          {/* Right Side */}
          <div>
            <FadeIn direction="right">
              <span className="mb-4 inline-block text-sm font-semibold tracking-[0.3em] text-orange-500 uppercase">
                About Us
              </span>

              <h2 className="mb-5 text-4xl leading-tight font-bold text-slate-900 lg:text-[46px] dark:text-white">
                Driving <span className="text-orange-500">Growth</span>{" "}
                Through
                <br />
                Smart eCommerce
              </h2>

              <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600 dark:text-gray-300">
                We help brands grow across Amazon, Walmart, eBay, TikTok
                Shop, and Shopify with marketplace management, listing
                optimization, advertising, and data-driven strategies.
              </p>
            </FadeIn>

            {/* Features */}
            <StaggerGrid className="mb-8 grid gap-5">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <StaggerItem
                    key={feature.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold text-slate-900 dark:text-white">
                        {feature.title}
                      </h4>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400">
                        {feature.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>

            {/* CTA */}
            <FadeIn>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition hover:bg-primary/90"
                >
                  Learn More
                  <ArrowRight size={18} />
                </a>

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500 dark:text-gray-400">
                      Contact Us
                    </p>

                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      <p>+15649009218</p>
                      <p>+923096491313</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
