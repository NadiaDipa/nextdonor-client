
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  MapPin,
  Droplet,
  ImagePlus,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Loader2,
  Sun,
  Moon,
} from "lucide-react";

const logoTextClass =
  "transition-colors duration-200 group-hover:text-[#BF092F] group-focus-visible:text-[#BF092F] dark:group-hover:text-[#B94755] dark:group-focus-visible:text-[#B94755]";

/* Reusable logo */
function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-tight ${className}`}
    >
      <span className={logoTextClass}>NextD</span>

      <svg
        viewBox="4.5 2.5 15 20.5"
        fill="#BF092F"
        className="mx-[0.04em] h-[0.68em] w-[0.5em] translate-y-[0.03em] transition-transform duration-300 group-hover:-translate-y-0.5"
        aria-label="Blood drop"
      >
        <path d="M12 2.5C12 2.5 4.5 11.1 4.5 16.1C4.5 20.2 7.9 23 12 23C16.1 23 19.5 20.2 19.5 16.1C19.5 11.1 12 2.5 12 2.5Z" />
      </svg>

      <span className={logoTextClass}>nor</span>
    </span>
  );
}

/* Hero heading */
function HeroTitle({ className = "" }: { className?: string }) {
  return (
    <h1
      className={`font-[family-name:var(--font-manrope)] font-extrabold leading-[1.12] tracking-tight ${className}`}
    >
      Be Someone&apos;s
      <br />
      <span className="text-[#B94755]">Hope.</span>
    </h1>
  );
}

/* Trust badge */
function TrustBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md md:px-5 md:py-2.5 md:text-sm">
      <ShieldCheck className="h-4 w-4 text-[#3B9797]" />
      Trusted Blood Donation Network
    </div>
  );
}

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);

  /* Initialize theme from localStorage */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const shouldUseDark = savedTheme
      ? savedTheme === "dark"
      : prefersDark;

    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  /* Toggle theme */
  const toggleTheme = () => {
    const nextTheme = !isDark;

    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  /* Handle registration */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setIsLoading(true);

    // UI only. Backend registration will be integrated later.
    console.log("Registration submitted:", {
      name,
      email,
      avatar,
      bloodGroup,
      district,
      upazila,
    });

    setTimeout(() => setIsLoading(false), 1200);
  };

  const inputClass =
    "h-10 w-full rounded-xl border border-[#132440]/15 bg-white/80 text-sm text-[#132440] outline-none transition-all duration-200 placeholder:text-[#132440]/35 hover:border-[#132440]/30 focus:border-[#3B9797] focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,151,151,0.15)] dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:focus:bg-white/10";

  const labelClass =
    "text-xs font-semibold text-[#132440] sm:text-sm dark:text-white/90";

  const iconClass =
    "absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#16476A]/50 dark:text-white/40";

  return (
    <main className="relative flex min-h-svh items-start justify-center overflow-hidden bg-[#132440] px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:items-center lg:px-8 lg:py-12">
      {/* Background Image */}
      <Image
        src="/login-background.png"
        alt="Blood donation healthcare background"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-[#132440]/35" />

      <div className="absolute inset-0 bg-gradient-to-b from-[#132440]/85 via-[#132440]/55 to-[#132440]/80 lg:bg-gradient-to-r lg:from-[#132440]/90 lg:via-[#132440]/45 lg:to-[#132440]/25" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#132440]/50 via-transparent to-transparent" />

      {/* Back to Home */}
      <Link
        href="/"
        className="group absolute left-4 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#B94755] hover:bg-[#B94755] sm:left-6 sm:top-6 sm:text-sm lg:left-8"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        Back to Home
      </Link>

      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="absolute right-4 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:border-[#B94755] hover:bg-[#B94755] sm:right-6 sm:top-6 lg:right-8"
      >
        {isDark ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )}
      </button>

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12 xl:gap-16">
        {/* Left Hero Content */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden max-w-lg space-y-5 text-white lg:block"
        >
          <TrustBadge />

          <HeroTitle className="text-5xl xl:text-6xl" />

          <p className="max-w-md text-base leading-8 text-white/80">
            Join our community of generous donors. Your one step can make a
            meaningful difference in someone&apos;s life.
          </p>

          <div className="flex items-center gap-3 pt-4 text-sm font-medium text-white/75">
            <span className="h-px w-10 bg-[#3B9797]" />
            Donate Blood • Save Lives
          </div>
        </motion.div>

        {/* Register Card */}
        <div className="mx-auto w-full max-w-xl sm:max-w-2xl md:max-w-3xl lg:max-w-xl xl:max-w-2xl">
          {/* Mobile Hero */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 space-y-3 text-center text-white sm:mb-7 sm:space-y-4 md:mb-9 md:space-y-5 lg:hidden"
          >
            <TrustBadge />
            <HeroTitle className="text-3xl sm:text-5xl md:text-6xl" />
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative w-full rounded-2xl border border-white/60 bg-white/90 p-5 shadow-[0_30px_70px_-20px_rgba(10,25,60,0.55)] backdrop-blur-2xl sm:rounded-3xl sm:p-8 md:p-10 lg:p-9 xl:p-10 dark:border-white/15 dark:bg-[#132440]/90"
          >
            {/* Top Accent Line */}
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#3B9797] to-transparent" />

            {/* Heading */}
            <div className="mb-6 md:mb-8 lg:mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3B9797] md:text-sm">
                Become a Donor
              </p>

              <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-extrabold tracking-tight text-[#132440] sm:text-3xl md:text-4xl lg:text-3xl dark:text-white">
                Create Account
              </h2>

              <Link
                href="/"
                aria-label="NextDonor home"
                className="group mt-1 inline-flex text-2xl text-[#132440] sm:text-3xl md:text-4xl dark:text-white"
              >
                <BrandMark />
              </Link>

              <p className="mt-2 text-sm leading-6 text-[#16476A]/75 md:text-base md:leading-7 lg:text-sm dark:text-white/65">
                Join NextDonor and become a part of saving lives.
              </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5 lg:space-y-4">
              {/* Full Name and Email */}
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className={labelClass}>
                    Full Name
                  </label>

                  <div className="relative">
                    <User className={iconClass} />

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className={`${inputClass} pl-10 pr-3 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className={labelClass}>
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className={iconClass} />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`${inputClass} pl-10 pr-3 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                    />
                  </div>
                </div>
              </div>

              {/* Avatar Upload */}
              <div className="space-y-2">
                <label htmlFor="avatar" className={labelClass}>
                  Profile Picture
                </label>

                <div className="relative">
                  <ImagePlus className={iconClass} />

                  <input
                    id="avatar"
                    name="avatar"
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) =>
                      setAvatar(e.target.files?.[0] || null)
                    }
                    className="block min-h-10 w-full cursor-pointer rounded-xl border border-[#132440]/15 bg-white/80 py-2 pl-10 pr-3 text-xs text-[#132440] file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#132440] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:border-[#132440]/30 md:min-h-12 md:text-sm md:file:py-2 dark:border-white/15 dark:bg-white/5 dark:text-white dark:file:bg-[#3B9797]"
                  />
                </div>

                <p className="text-[11px] text-[#16476A]/60 md:text-xs dark:text-white/50">
                  {avatar ? avatar.name : "Upload a profile image."}
                </p>
              </div>

              {/* Blood Group */}
              <div className="space-y-2">
                <label htmlFor="bloodGroup" className={labelClass}>
                  Blood Group
                </label>

                <div className="relative">
                  <Droplet className={iconClass} />

                  <select
                    id="bloodGroup"
                    name="bloodGroup"
                    required
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className={`${inputClass} appearance-none pl-10 pr-3 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                  >
                    <option value="" disabled>
                      Select your blood group
                    </option>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                      (group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {/* District and Upazila */}
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="district" className={labelClass}>
                    District
                  </label>

                  <div className="relative">
                    <MapPin className={iconClass} />

                    <input
                      id="district"
                      name="district"
                      type="text"
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="Enter district"
                      className={`${inputClass} pl-10 pr-3 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="upazila" className={labelClass}>
                    Upazila
                  </label>

                  <div className="relative">
                    <MapPin className={iconClass} />

                    <input
                      id="upazila"
                      name="upazila"
                      type="text"
                      required
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      placeholder="Enter upazila"
                      className={`${inputClass} pl-10 pr-3 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                    />
                  </div>
                </div>
              </div>

              {/* Password and Confirm Password */}
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="password" className={labelClass}>
                    Password
                  </label>

                  <div className="relative">
                    <Lock className={iconClass} />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create password"
                      className={`${inputClass} pl-10 pr-10 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#16476A]/50 hover:text-[#132440] dark:text-white/40 dark:hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="confirmPassword" className={labelClass}>
                    Confirm Password
                  </label>

                  <div className="relative">
                    <Lock className={iconClass} />

                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      className={`${inputClass} pl-10 pr-10 md:h-12 md:text-base lg:h-10 lg:text-sm`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-[#16476A]/50 hover:text-[#132440] dark:text-white/40 dark:hover:text-white"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Register Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                className="group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#B94755]/60 bg-[#132440] px-5 text-sm font-semibold text-white shadow-md shadow-[#132440]/20 transition-all duration-300 hover:bg-[#B94755] disabled:cursor-not-allowed disabled:opacity-70 md:h-12 md:text-base lg:h-11 lg:text-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Login Link */}
            <p className="mt-5 text-center text-[14px] text-[#132440]/70 sm:text-sm md:mt-6 md:text-base lg:mt-5 lg:text-sm dark:text-white/70">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-[#BF092F] transition-colors hover:text-[#16476A] hover:underline hover:underline-offset-4 dark:text-[#B94755] dark:hover:text-[#3B9797]"
              >
                Login
              </Link>
            </p>

            {/* Trust Message */}
            <div className="mt-5 border-t border-[#132440]/10 pt-4 text-center dark:border-white/10">
              <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#132440]/60 sm:text-xs md:text-sm lg:text-xs dark:text-white/60">
                <Lock className="h-3 w-3 shrink-0 text-[#3B9797]" />
                Your safety and privacy are our priority.
              </p>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}
