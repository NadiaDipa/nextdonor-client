
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { motion } from "framer-motion";

// Desktop image fade
const fadeMask = {
  maskImage:
    "radial-gradient(ellipse 85% 70% at 68% 55%, black 55%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%), linear-gradient(to right, transparent 0%, black 12%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 85% 70% at 68% 55%, black 55%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 8%), linear-gradient(to right, transparent 0%, black 12%)",
  maskComposite: "intersect, intersect",
  WebkitMaskComposite: "source-in, source-in",
} as const;

// Mobile image fade
const mobileFade = {
  maskImage:
    "linear-gradient(to right, transparent 0%, black 18%), linear-gradient(to bottom, black 78%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, black 18%), linear-gradient(to bottom, black 78%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F4] dark:bg-[#132440]">
      {/* Desktop Image */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={imageVariants}
        className="pointer-events-none absolute top-4 bottom-8 left-[32%] right-0 hidden overflow-hidden xl:block dark:mix-blend-lighten"
        style={fadeMask}
        aria-hidden
      >
        <Image
          src="/hero-blood-donation-light.jpg"
          alt=""
          fill
          priority
          sizes="68vw"
          className="origin-bottom-right scale-[1.05] object-cover object-right dark:hidden"
        />

        <Image
          src="/hero-blood-donation.jpg"
          alt=""
          fill
          sizes="68vw"
          className="hidden origin-bottom-right scale-[1.05] object-cover object-right dark:block"
        />
      </motion.div>

      {/* Mobile / Tablet Image */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={imageVariants}
        className="relative w-full xl:hidden"
      >
        <div
          className="relative aspect-[10/7] w-full sm:aspect-[3/2] dark:mix-blend-lighten"
          style={mobileFade}
        >
          <Image
            src="/hero-blood-donation-light.jpg"
            alt="NextDonor blood donation illustration"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right dark:hidden"
          />

          <Image
            src="/hero-blood-donation.jpg"
            alt=""
            fill
            sizes="100vw"
            className="hidden object-cover object-right dark:block"
          />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-center px-4 pt-8 pb-8 sm:px-6 sm:pt-10 sm:pb-6 lg:px-8 xl:min-h-[660px] xl:justify-start xl:py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-xl text-center xl:text-left"
        >
          <motion.span
            variants={itemVariants}
            className="mb-5 inline-flex rounded-full border border-[#3B9797]/30 bg-[#3B9797]/10 px-3.5 py-1.5 text-xs font-semibold text-[#16476A] sm:mb-6 sm:px-4 sm:py-2 sm:text-sm dark:text-[#3B9797]"
          >
            Donate Blood • Save Lives
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="font-[var(--font-manrope)] text-3xl font-extrabold leading-[1.12] tracking-tight text-balance text-[#132440] sm:text-4xl md:text-5xl xl:text-[4.25rem] dark:text-[#F7F8F4]"
          >
            Your One Drop.
            <span className="block">
              Someone&apos;s <br className="hidden xl:block" />
              <span className="text-[#BF092F] dark:text-[#B94755]">
                New Beginning.
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-5 max-w-lg text-pretty text-sm leading-relaxed text-[#16476A]/80 sm:mt-6 sm:text-base sm:leading-8 xl:mx-0 dark:text-[#F7F8F4]/70"
          >
            A single blood donation can make a meaningful difference. Connect
            with donors and help someone get the blood they need.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4 xl:justify-start"
          >
            <Link
              href="/search-donors"
              className="group inline-flex w-full items-center justify-center rounded-full border border-[#BF092F]/60 bg-[#132440] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#BF092F] sm:w-auto sm:text-base dark:bg-[#132440] dark:hover:bg-[#B94755]"
            >
              Find a Donor
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/donation-requests/create"
              className="inline-flex w-full items-center justify-center rounded-full border border-[#16476A]/30 px-6 py-3.5 text-sm font-semibold text-[#132440] transition-all duration-300 hover:border-[#BF092F] hover:text-[#BF092F] sm:w-auto sm:text-base dark:border-white/30 dark:text-[#F7F8F4] dark:hover:border-[#B94755] dark:hover:bg-white/5 dark:hover:text-[#F7F8F4]"
            >
              <Search className="mr-2 h-4 w-4" />
              Request Blood
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
