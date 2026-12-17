
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F4] dark:bg-[#132440]">

      {/* Desktop Background Images */}
      <Image
        src="/hero-blood-donation-light.jpg"
        alt="NextDonor blood donation illustration"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center lg:block dark:lg:hidden"
      />

      <Image
        src="/hero-blood-donation.jpg"
        alt="NextDonor blood donation illustration"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-center dark:lg:block"
      />

      {/* Desktop Background Overlay */}
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#F7F8F4] via-[#F7F8F4]/90 to-transparent dark:from-[#132440] dark:via-[#132440]/85 dark:to-transparent lg:block" />

      {/* Mobile and Tablet Images */}
      <div className="relative mx-auto flex w-full justify-center px-4 pt-8 lg:hidden">
        <div className="relative aspect-[5/4] w-full max-w-2xl">
          <Image
            src="/hero-blood-donation-light.jpg"
            alt="NextDonor blood donation illustration"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain dark:hidden"
          />

          <Image
            src="/hero-blood-donation.jpg"
            alt="NextDonor blood donation illustration"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="hidden object-contain dark:block"
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center px-5 py-14 lg:min-h-[780px] lg:px-8 lg:py-16">

        <div className="max-w-xl">
          <span className="mb-6 inline-flex rounded-full border border-[#3B9797]/30 bg-[#3B9797]/10 px-4 py-2 text-sm font-semibold text-[#16476A] dark:text-[#3B9797]">
            Donate Blood • Save Lives
          </span>

          <h1 className="max-w-xl font-[var(--font-manrope)] text-4xl font-extrabold leading-tight tracking-tight text-[#132440] dark:text-[#F7F8F4] md:text-5xl lg:text-6xl">
            Your One Drop.
            <span className="block text-[#BF092F]">
              Someone&apos;s New Beginning.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#16476A]/80 dark:text-[#F7F8F4]/70">
            A single blood donation can make a meaningful difference.
            Connect with donors and help someone get the blood they need.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="group inline-flex items-center rounded-full border border-[#BF092F] bg-[#132440] px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-[#BF092F] dark:bg-[#132440] dark:hover:bg-[#a30728]"
            >
              Join as Donor
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/search-donors"
              className="inline-flex items-center rounded-full border border-[#16476A]/30 px-6 py-3.5 font-semibold text-[#132440] transition-all duration-300 hover:border-[#BF092F] hover:text-[#BF092F] dark:border-white/30 dark:text-[#F7F8F4] dark:hover:border-[#BF092F] dark:hover:text-[#BF092F]"
            >
              <Search className="mr-2 h-4 w-4" />
              Find Donors
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
