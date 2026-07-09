"use client";
import { useState } from "react";
import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
import { StaggerGrid, StaggerItem } from "../Common/Motion";

const Pricing = () => {
  const [isMonthly, setIsMonthly] = useState(true);

  return (
    <section id="pricing" className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Flexible Service Plans for Growing Stores"
          paragraph="Choose the support level that matches your marketplace goals, from launch support to full-scale growth management."
          center
          width="665px"
        />

        <div className="w-full">
          <div className="mb-8 flex justify-center md:mb-12 lg:mb-16">
            <span
              onClick={() => setIsMonthly(true)}
              className={`${
                isMonthly
                  ? "text-primary pointer-events-none"
                  : "text-dark dark:text-white"
              } mr-4 cursor-pointer text-base font-semibold`}
            >
              Monthly
            </span>
            <div
              onClick={() => setIsMonthly(!isMonthly)}
              className="flex cursor-pointer items-center"
            >
              <div className="relative">
                <div className="h-5 w-14 rounded-full bg-[#1D2144] shadow-inner"></div>
                <div
                  className={`${
                    isMonthly ? "" : "translate-x-full"
                  } shadow-switch-1 bg-primary absolute top-[-4px] left-0 flex h-7 w-7 items-center justify-center rounded-full transition`}
                >
                  <span className="active h-4 w-4 rounded-full bg-white"></span>
                </div>
              </div>
            </div>
            <span
              onClick={() => setIsMonthly(false)}
              className={`${
                isMonthly
                  ? "text-dark dark:text-white"
                  : "text-primary pointer-events-none"
              } ml-4 cursor-pointer text-base font-semibold`}
            >
              Yearly
            </span>
          </div>
        </div>

        <StaggerGrid className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <StaggerItem>
            <PricingBox
              packageName="Launch"
              price={isMonthly ? "499" : "4990"}
              duration={isMonthly ? "mo" : "yr"}
              subtitle="Perfect for new sellers building a strong marketplace foundation."
            >
              <OfferList text="Storefront setup and branding" status="active" />
              <OfferList text="Product listing optimization" status="active" />
              <OfferList text="Basic ad campaign support" status="active" />
              <OfferList text="Email support" status="active" />
              <OfferList text="Monthly performance review" status="inactive" />
              <OfferList text="Priority account management" status="inactive" />
            </PricingBox>
          </StaggerItem>
          <StaggerItem>
            <PricingBox
              packageName="Growth"
              price={isMonthly ? "1499" : "14990"}
              duration={isMonthly ? "mo" : "yr"}
              subtitle="For sellers ready to scale traffic, sales, and repeat revenue."
            >
              <OfferList
                text="Unlimited marketplace optimization"
                status="active"
              />
              <OfferList text="Advanced PPC and retargeting" status="active" />
              <OfferList text="Inventory and listing strategy" status="active" />
              <OfferList text="Priority support" status="active" />
              <OfferList text="Weekly performance reporting" status="active" />
              <OfferList text="Growth roadmap planning" status="inactive" />
            </PricingBox>
          </StaggerItem>
          <StaggerItem>
            <PricingBox
              packageName="Scale"
              price={isMonthly ? "2999" : "29990"}
              duration={isMonthly ? "mo" : "yr"}
              subtitle="Full-service support for established brands expanding across channels."
            >
              <OfferList text="Multi-channel growth strategy" status="active" />
              <OfferList text="Dedicated account management" status="active" />
              <OfferList
                text="Advanced advertising and retargeting"
                status="active"
              />
              <OfferList text="Priority support" status="active" />
              <OfferList text="Weekly reporting and insights" status="active" />
              <OfferList text="Revenue growth planning" status="active" />
            </PricingBox>
          </StaggerItem>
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
