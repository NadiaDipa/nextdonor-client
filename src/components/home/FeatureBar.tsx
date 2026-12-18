
import {
  Droplet,
  HeartHandshake,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

const features = [
  {
    icon: Droplet,
    title: "Find a Donor",
    description: "Locate available blood donors near you.",
  },
  {
    icon: HeartHandshake,
    title: "Request Blood",
    description: "Post a request when someone needs blood.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description: "Your safety and trust matter to us.",
  },
  {
    icon: UsersRound,
    title: "Be a Hero",
    description: "Become a donor and spread hope.",
  },
];

export default function FeatureBar() {
  return (
    <section className="bg-[#F7F8F4] px-4 py-12 dark:bg-[#132440] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#16476A]/25 bg-white/70 dark:border-white/10 dark:bg-[#16476A]/20 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`flex flex-col items-center px-3 py-7 text-center sm:px-6 sm:py-9 ${
                  index % 2 === 0
                    ? "border-r border-[#16476A]/10 dark:border-white/10"
                    : ""
                } ${
                  index < 2
                    ? "border-b border-[#16476A]/10 dark:border-white/10"
                    : ""
                } ${
                  index !== 3
                    ? "lg:border-b-0 lg:border-r lg:border-[#16476A]/10 dark:lg:border-white/10"
                    : "lg:border-r-0"
                }`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3B9797]/15 text-[#16476A] dark:text-[#3B9797] sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                </div>

                <h3 className="font-[var(--font-manrope)] text-sm font-bold text-[#132440] sm:text-base dark:text-[#F7F8F4]">
                  {feature.title}
                </h3>

                <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#16476A]/75 sm:text-sm dark:text-[#F7F8F4]/65">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
