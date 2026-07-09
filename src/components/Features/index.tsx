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
    title: "Shopify Store Management",
    description:
      "Shopify store care including storefront setup, product catalog management, and conversion-focused optimization.",
    iconSrc: "/images/shopify.png",
    iconAlt: "Shopify logo",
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
    title: "A+ Content & Listing Optimization",
    description:
      "We refine storefront copy, visuals, and product detail pages to improve clicks, trust, and conversions.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" className="fill-current">
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-13Zm3 2v1.5h10V7.5H7Zm0 4v1.5h10V11.5H7Zm0 4v1.5h7V15.5H7Z" />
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
              <div className="pointer-events-none absolute inset-0 animate-[shimmer_3.2s_ease-in-out_infinite] bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.6)_45%,transparent_90%)] dark:bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.14)_45%,transparent_90%)]" />
              <div className="relative z-10">
                <div className="mb-5 flex h-18 w-18 items-center justify-center rounded-2xl text-primary transition duration-300 group-hover:scale-110">
                  {service.iconSrc ? (
                    <Image
                      src={service.iconSrc}
                      alt={service.iconAlt}
                      width={50}
                      height={50}
                      className={service.iconClassName ?? "h-10 w-auto object-contain"}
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
