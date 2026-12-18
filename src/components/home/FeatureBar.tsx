
"use client";

import {
  Droplet,
  HeartHandshake,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Droplet,
    title: "Find a Donor",
    description: "Locate available blood donors near you.",
    number: "01",
  },
  {
    icon: HeartHandshake,
    title: "Request Blood",
    description: "Post a request when someone needs blood.",
    number: "02",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description: "Your safety and trust matter to us.",
    number: "03",
  },
  {
    icon: UsersRound,
    title: "Be a Hero",
    description: "Become a donor and spread hope.",
    number: "04",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function FeatureBar() {
  return (
    <section className="bg-[#F0F5F3] px-4 py-16 dark:bg-[#132440] sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-9 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#3B9797]">
            What We Offer
          </span>

          <h2 className="mt-3 font-[var(--font-manrope)] text-2xl font-extrabold text-[#132440] sm:text-3xl dark:text-[#F7F8F4]">
            Making Blood Donation Easier
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#16476A]/70 dark:text-[#F7F8F4]/65">
            Everything you need to connect, donate, and make a difference.
          </p>
        </div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-2xl border border-[#16476A]/10 bg-white p-6 shadow-[0_5px_25px_rgba(19,36,64,0.04)] transition-all duration-300 hover:border-[#3B9797]/40 hover:shadow-[0_12px_35px_rgba(22,71,106,0.10)] dark:border-white/10 dark:bg-[#16476A]/20 dark:shadow-none dark:hover:border-[#3B9797]/40 sm:p-7"
              >
                {/* Card Number */}
                <div className="absolute right-5 top-5 text-4xl font-bold text-[#16476A]/[0.06] dark:text-white/[0.06]">
                  {feature.number}
                </div>

                {/* Feature Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B9797]/10 text-[#16476A] transition-all duration-300 group-hover:bg-[#3B9797] group-hover:text-white dark:text-[#3B9797] dark:group-hover:text-white">
                  <Icon className="h-7 w-7" strokeWidth={1.8} />
                </div>

                {/* Feature Content */}
                <h3 className="mt-6 font-[var(--font-manrope)] text-lg font-bold text-[#132440] dark:text-[#F7F8F4]">
                  {feature.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-[#16476A]/70 dark:text-[#F7F8F4]/65">
                  {feature.description}
                </p>

                {/* NextDonor Branding */}
                <div className="mt-5 flex items-center justify-between border-t border-[#16476A]/10 pt-4 dark:border-white/10">
                  <div className="flex items-center text-sm font-extrabold tracking-tight text-[#132440] dark:text-[#F7F8F4]">
                    <span>NextD</span>

                    <svg
                      viewBox="0 0 24 24"
                      fill="#BF092F"
                      className="h-[1em] w-[0.88em] translate-y-[0.08em]"
                      aria-label="Blood drop"
                    >
                      <path d="M12 2.5C12 2.5 4.5 11.1 4.5 16.1C4.5 20.2 7.9 23 12 23C16.1 23 19.5 20.2 19.5 16.1C19.5 11.1 12 2.5 12 2.5Z" />
                    </svg>

                    <span>nor</span>
                  </div>

                  <span className="text-[10px] font-medium tracking-wide text-[#3B9797]">
                    Save Lives
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
