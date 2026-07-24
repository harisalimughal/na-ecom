import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import AboutUsSection from "@/components/About/AboutUsSection";
import Courses from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import HowWeWork from "@/components/HowWeWork";
import OurValue from "@/components/OurValue";
import Pricing from "@/components/Pricing";
import StatsGallery from "@/components/StatsGallery";
import StatsStrip from "@/components/StatsStrip";
import Reviews from "@/components/Testimonials";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NA Ecommerce | Amazon, Walmart, eBay & TikTok Shop Growth",
  description: "This is Home for Startup Nextjs Template",
  // other metadata
};

export default function Home() {
  return (
    <>
      {/* <ScrollUp />
      <Hero />
      <AboutUsSection />
      <StatsStrip />
      <HowWeWork />
      <Features />
      <OurValue />
      <Reviews />
      <StatsGallery />
      <Pricing />
      <Courses />
      <Contact /> */}
    </>
  );
}
