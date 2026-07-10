"use client";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#features" },
    { label: "Contact Us", href: "#contact" },
  ];

  const services = [
    "Amazon Management",
    "Walmart Management",
    "eBay Management",
    "Shopify Management",
    "TikTok Shop Management",
    "E-commerce Management",
  ];

  return (
    <footer className="relative z-10 bg-white py-8 text-slate-900 md:py-10 lg:py-12 dark:bg-black dark:text-white">
      <div className="container">
        <div className="mx-auto mb-4 max-w-3xl text-center">
          <Link
            href="/"
            className="mb-4 inline-block w-full max-w-[180px] opacity-90 transition hover:opacity-100"
          >
            <Image
              src="/images/logo/na-logo.png"
              alt="NA Ecommerce logo"
              width={180}
              height={45}
              className="mx-auto h-auto w-full"
            />
          </Link>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-slate-600 sm:text-base dark:text-[#D1D5DB]">
            Empowering brands with expert Amazon, Walmart, eBay, TikTok Shop,
            and Shopify management solutions to scale sales, optimize listings,
            and grow profitably across all major online marketplaces.
          </p>
        </div>

        <div className="mb-12 h-px bg-slate-200/50 dark:bg-white/10"></div>

        <div className="grid gap-10 text-center lg:grid-cols-3 lg:justify-items-center">
          <div className="w-full max-w-sm">
            <h3 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
              Menu
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-[#CBD5E1]">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-orange-500 dark:hover:text-orange-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-sm">
            <h3 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
              Service
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-[#CBD5E1]">
              {services.map((service) => (
                <li
                  key={service}
                  className="transition hover:text-orange-500 dark:hover:text-orange-400"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-sm">
            <h3 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">
              Contact Info
            </h3>
            <div className="space-y-1.5 text-sm text-slate-600 dark:text-[#CBD5E1]">
              <div className="flex flex-col items-center gap-1">
                <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <p className="text-center">
                  75A, Commercial Market, Model Town, Multan, Pakistan
                </p>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 4H20V20H4V4Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M4 7L12 13L20 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
                <a
                  href="mailto:info.nacommerce@gmail.com"
                  className="transition hover:text-orange-500 dark:hover:text-orange-400"
                >
                  info.nacommerce@gmail.com
                </a>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22 16.92V19C22 19.55 21.55 20 21 20C10.5066 20 2 11.4934 2 1C2 0.447715 2.44772 0 3 0H5.09C5.58 0 6.03 0.208 6.37 0.57L8.27 2.47C8.58 2.78 8.73 3.19 8.7 3.62C8.65 4.65 8.78 5.7 9.07 6.7C9.24 7.25 9.05 7.86 8.57 8.22L7.08 9.37C8.71 12.83 11.17 15.29 14.63 16.92L15.78 15.43C16.14 14.95 16.75 14.75 17.3 14.92C18.31 15.21 19.36 15.35 20.39 15.3C20.82 15.27 21.23 15.42 21.54 15.73L23.45 17.63C23.82 17.97 24 18.44 24 18.92V21C24 21.55 23.55 22 23 22H21.92C21.42 22 20.95 21.82 20.61 21.48L18.92 19.79C18.51 19.38 18.37 18.74 18.57 18.16C18.82 17.49 19 16.79 19 16.08V16.92Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <div className="space-y-0">
                  <a
                    href="tel:+15649009218"
                    className="block transition hover:text-orange-500 dark:hover:text-orange-400"
                  >
                    +15649009218
                  </a>
                  <a
                    href="tel:+923096491313"
                    className="block transition hover:text-orange-500 dark:hover:text-orange-400"
                  >
                    +923096491313
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200/70 pt-6 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-300">
          © {new Date().getFullYear()} NA Ecommerce. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
