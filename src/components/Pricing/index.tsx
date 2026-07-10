"use client";
import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
import { StaggerGrid, StaggerItem } from "../Common/Motion";

const Pricing = () => {
  const packages = [
    {
      packageName: "Share Base Package",
      subtitle:
        "A shared foundation for brands that want reliable marketplace support and clear execution.",
      features: [
        ["Shared account setup and planning", "active"],
        ["Listing optimization", "active"],
        ["Basic support and updates", "active"],
        ["Performance review", "active"],
        ["Dedicated account management", "inactive"],
        ["Advanced growth strategy", "inactive"],
      ] as const,
    },
    {
      packageName: "30% - 40% Service Charges",
      subtitle:
        "A flexible service model for brands that prefer growth support with a 30% to 40% service charge structure.",
      features: [
        ["Marketplace setup and optimization", "active"],
        ["Storefront maintenance", "active"],
        ["Reporting and insights", "active"],
        ["Priority support", "active"],
        ["Full advertising management", "inactive"],
        ["Dedicated strategy sessions", "inactive"],
      ] as const,
    },
    {
      packageName: "50/50 Partnership for Investors",
      subtitle:
        "A partnership model for investors who want aligned ownership, shared outcomes, and long-term scale.",
      features: [
        ["Shared investment structure", "active"],
        ["Joint growth planning", "active"],
        ["Aligned revenue goals", "active"],
        ["Transparent reporting", "active"],
        ["Operational collaboration", "active"],
        ["Scale strategy support", "active"],
      ] as const,
    },
  ];

  return (
    <section id="pricing" className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Service Packages"
          paragraph="Choose the package that matches how you want to grow your business."
          center
          width="665px"
        />

        <StaggerGrid className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((service) => (
            <StaggerItem key={service.packageName}>
              <PricingBox
                packageName={service.packageName}
                subtitle={service.subtitle}
              >
                {service.features.map(([text, status]) => (
                  <OfferList key={text} text={text} status={status} />
                ))}
              </PricingBox>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <div className="absolute bottom-0 left-0 z-[-1]">
        <svg
          width="239"
          height="601"
          viewBox="0 0 239 601"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            opacity="0.3"
            x="-184.451"
            y="600.973"
            width="196"
            height="541.607"
            rx="2"
            transform="rotate(-128.7 -184.451 600.973)"
            fill="url(#paint0_linear_93:235)"
          />
          <rect
            opacity="0.3"
            x="-188.201"
            y="385.272"
            width="59.7544"
            height="541.607"
            rx="2"
            transform="rotate(-128.7 -188.201 385.272)"
            fill="url(#paint1_linear_93:235)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_93:235"
              x1="-90.1184"
              y1="420.414"
              x2="-90.1184"
              y2="1131.65"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#f97316" />
              <stop offset="1" stopColor="#f97316" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_93:235"
              x1="-159.441"
              y1="204.714"
              x2="-159.441"
              y2="915.952"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#f97316" />
              <stop offset="1" stopColor="#f97316" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Pricing;
