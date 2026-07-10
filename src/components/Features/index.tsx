"use client";

import Image from "next/image";
import OrangeDecor from "../Common/OrangeDecor";
import SectionTitle from "../Common/SectionTitle";
import { StaggerGrid, StaggerItem } from "../Common/Motion";

const services = [
  {
    title: "Amazon Store Management",
    description:
      "Complete Amazon store setup, A+ content, inventory oversight, and optimization to keep your business moving.",
    iconSrc: "/images/amazon.png",
    iconAlt: "Amazon logo",
  },
  {
    title: "Walmart Store Management",
    description:
      "Walmart store support with listings, pricing optimization, and account health management for marketplace success.",
    iconSrc: "/images/walmart.png",
    iconAlt: "Walmart logo",
  },
  {
    title: "TikTok Shop Management",
    description:
      "TikTok Shop storefront setup, catalog management, and campaign readiness for social commerce growth.",
    iconSrc: "/images/ttshop.png",
    iconAlt: "TikTok Shop logo",
  },
  {
    title: "eBay Store Management",
    description:
      "eBay store optimization, listing refreshes, customer service support, and performance monitoring.",
    iconSrc: "/images/ebay.png",
    iconAlt: "eBay logo",
  },
  {
    title: "Etsy Store Management",
    description:
      "Etsy shop management with listing optimization, brand storytelling, and customer relationship support.",
    iconSrc: "/images/etsy.png",
    iconAlt: "Etsy logo",
    iconClassName: "h-14 w-auto",
  },
  {
    title: "Account Reinstatement",
    description:
      "Support to activate suspended accounts and restore marketplace access so your business can keep moving.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" className="fill-current">
        <path d="M12 2 3 6v6c0 5.25 3.56 10.15 9 12 5.44-1.85 9-6.75 9-12V6l-9-4Zm1 13.59V18h-2v-2.41l-2.3-2.3 1.41-1.41L12 13.17l2.89-2.89 1.41 1.41-2.3 2.3Z" />
      </svg>
    ),
  },
  {
    title: "Product Research & Hunting",
    description:
      "We identify profitable product opportunities and market gaps with data-backed research and competitor analysis.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" className="fill-current">
        <path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Zm-2-4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      </svg>
    ),
  },
  {
    title: "Growth & Scaling Strategy",
    description:
      "We create custom growth plans, analytics dashboards, and expansion roadmaps to increase revenue over time.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" className="fill-current">
        <path d="M5 19V9h3v10H5Zm5 0V5h3v14h-3Zm5 0v-7h3v7h-3Z" />
      </svg>
    ),
  },
  {
    title: "LLC Creation & Bank Account Setup",
    description:
      "End-to-end business setup support for LLC formation and bank account creation.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" className="fill-current">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-11ZM7 8h10V6H7v2Zm0 4h10v-2H7v2Zm0 4h6v-2H7v2Z" />
      </svg>
    ),
  },
];

const Features = () => {
  return (
    <section id="features" className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="What We Deliver"
          paragraph="Comprehensive eCommerce solutions designed to help brands launch, grow, and scale your store."
          center
        />

        <StaggerGrid className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <StaggerItem
              key={service.title}
              className="group dark:bg-gray-dark relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(249,115,22,0.16)] dark:border-gray-700"
            >
              <div className="pointer-events-none absolute inset-0 animate-[shimmer_3.2s_ease-in-out_infinite] bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.6)_45%,transparent_90%)] dark:hidden" />
              <div className="relative z-10">
                <div className="text-primary mb-5 flex h-18 w-18 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110">
                  {service.iconSrc ? (
                    <Image
                      src={service.iconSrc}
                      alt={service.iconAlt}
                      width={50}
                      height={50}
                      className={
                        service.iconClassName ?? "h-10 w-auto object-contain"
                      }
                    />
                  ) : (
                    service.icon
                  )}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-black dark:text-white">
                  {service.title}
                </h3>
                <p className="text-body-color dark:text-body-color-dark text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
      <OrangeDecor variant="right" />
    </section>
  );
};

export default Features;
