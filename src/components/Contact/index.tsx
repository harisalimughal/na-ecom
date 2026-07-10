"use client";

import Image from "next/image";
import OrangeDecor from "../Common/OrangeDecor";
import { FadeIn, StaggerGrid, StaggerItem } from "../Common/Motion";

const contactDetails = [
  {
    label: "Name",
    value: "NA Ecommerce",
  },
  {
    label: "Address",
    value: "75A, Commercial Market, Model Town, Multan, Pakistan",
  },
  {
    label: "Email",
    value: "info.nacommerce@gmail.com",
  },
  {
    label: "Phone",
    value: "923096491313",
  },
  {
    label: "Working Hours",
    value: "Mon - Fri, 9:00 AM - 6:00 PM",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="mb-12 text-center">
          <span className="bg-primary/10 text-primary mb-3 inline-flex rounded-full px-4 py-2 text-sm font-semibold">
            Contact Us
          </span>
          <h2 className="mb-4 text-3xl font-bold text-black sm:text-4xl lg:text-5xl dark:text-white">
            Let&apos;s talk about your next growth move
          </h2>
          <p className="text-body-color mx-auto max-w-2xl text-base leading-7">
            Reach out if you need help with marketplace setup, store growth, or
            content optimization. We&apos;ll get back to you quickly.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn direction="left">
            <div className="shadow-three dark:bg-gray-dark rounded-2xl bg-white p-6 sm:p-8 lg:p-10">
              <h3 className="mb-6 text-2xl font-bold text-black dark:text-white">
                Contact Details
              </h3>

              <StaggerGrid className="grid gap-4 sm:grid-cols-2">
                {contactDetails.map((item) => (
                  <StaggerItem
                    key={item.label}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-700 dark:bg-white/5"
                  >
                    <p className="text-primary mb-2 text-sm font-semibold tracking-[0.2em] uppercase">
                      {item.label}
                    </p>
                    <p className="text-base font-medium text-black dark:text-white">
                      {item.value}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              <div className="bg-primary/5 dark:bg-primary/10 mt-6 rounded-xl p-5">
                <p className="text-body-color dark:text-body-color-dark text-sm leading-6">
                  We can also help with Amazon, Walmart, eBay, Etsy, TikTok
                  Shop, account reinstatement, LLC creation, bank account
                  setup, and product research.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <div className="group shadow-three dark:bg-gray-dark relative overflow-hidden rounded-2xl bg-white p-4 sm:p-6 lg:p-8">
              <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.45)_45%,transparent_90%)] opacity-70 transition duration-700 group-hover:translate-x-full dark:opacity-10" />
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/images/naecomoffice.png"
                  alt="NA Ecommerce office"
                  width={1200}
                  height={900}
                  className="h-[560px] w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="mb-2 text-sm font-semibold tracking-[0.25em] text-orange-300 uppercase">
                    Contact Workspace
                  </p>
                  <h3 className="max-w-sm text-2xl font-bold text-white sm:text-3xl">
                    A team ready to respond and keep your growth moving.
                  </h3>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
      <OrangeDecor variant="both" />
    </section>
  );
};

export default Contact;
