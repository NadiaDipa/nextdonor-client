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
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Loader2,
  Sun,
  Moon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const logoTextClass =
  "text-white transition-colors duration-200 group-hover:text-[#BF092F] group-focus-visible:text-[#BF092F] group-active:text-[#BF092F] dark:group-hover:text-[#B94755] dark:group-focus-visible:text-[#B94755] dark:group-active:text-[#B94755]";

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
        className="mx-[0.05em] h-[0.8em] w-[0.58em] translate-y-[0.06em] transition-transform duration-300 group-hover:-translate-y-0.5"
        aria-label="Blood drop"
      >
        <path d="M12 2.5C12 2.5 4.5 11.1 4.5 16.1C4.5 20.2 7.9 23 12 23C16.1 23 19.5 20.2 19.5 16.1C19.5 11.1 12 2.5 12 2.5Z" />
      </svg>

      <span className={logoTextClass}>nor</span>
    </span>
  );
}

/* Official multi-color Google "G" mark */
function GoogleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/* Hero heading */
function HeroTitle({ className = "" }: { className?: string }) {
  return (
    <h1
      className={`font-[family-name:var(--font-manrope)] font-extrabold leading-[1.12] tracking-tight ${className}`}
    >
      Your Kindness.
      <br />
      Saves <span className="text-[#B94755]">Lives.</span>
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

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const router = useRouter();
  const [message, setMessage] = useState("");

  /* Initialize theme from localStorage */
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    // Client-side validation (quick feedback only)
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }
    if (!password) {
      setMessage("Please enter your password.");
      return;
    }

    try {
      setIsLoading(true);

      // The server checks the email and password
      const { error } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe,
      });

      if (error) {
        toast.error(error.message ?? "Login failed");
        return;
      }

      toast.success("Login successful!");
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });

    if (error) {
      toast.error(error.message ?? "Google sign-in failed");
    }
  };

  const inputClass =
    "h-9 w-full rounded-xl border border-[#132440]/15 bg-white/80 text-[13px] text-[#132440] outline-none transition-all duration-200 placeholder:text-[#132440]/35 hover:border-[#132440]/30 focus:border-[#3B9797] focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,151,151,0.15)] sm:h-11 sm:text-sm md:h-14 md:text-lg lg:h-11 lg:text-sm dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:focus:bg-white/10";

  return (
    <main className="relative min-h-svh overflow-hidden bg-[#132440]">
      {/* Background Image */}
      <Image
        src="/login-background.png"
        alt="Blood donation healthcare background"
        fill
        priority
        sizes="100vw"
        className="fixed object-cover object-center"
      />

      {/* Base Overlay */}
      <div className="fixed inset-0 bg-[#132440]/35" />

      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#132440]/85 via-[#132440]/55 to-[#132440]/80 lg:bg-gradient-to-r lg:from-[#132440]/90 lg:via-[#132440]/45 lg:to-[#132440]/25" />

      {/* Bottom Vignette */}
      <div className="fixed inset-0 bg-gradient-to-t from-[#132440]/50 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[68rem] flex-col px-4 py-5 sm:px-6 lg:px-8">
        {/* Top Navigation */}
        <header className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            aria-label="NextDonor home"
            className="group inline-flex text-2xl text-white sm:text-3xl"
          >
            <BrandMark />
          </Link>

          <div className="flex items-center gap-3">
            {/* Back to Home */}
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full border border-[#B94755] bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md transition-all duration-300 hover:bg-[#B94755] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to Home
            </Link>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B94755] bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:bg-[#B94755]"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 items-start justify-center py-8 sm:py-10 lg:items-center lg:py-6">
          {/* Main Container */}
          <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1fr)_32rem] lg:gap-12 xl:gap-16">
            {/* Left Hero Content (Desktop) */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="hidden max-w-lg space-y-5 text-white lg:block"
            >
              <TrustBadge />

              <HeroTitle className="text-5xl xl:text-6xl" />

              <p className="max-w-md text-base leading-8 text-white/80">
                Connect with generous donors and help someone get a second
                chance at life.
              </p>

              <div className="flex items-center gap-3 pt-4 text-sm font-medium text-white/75">
                <span className="h-px w-10 bg-[#3B9797]" />
                Donate Blood • Save Lives
              </div>
            </motion.div>

            {/* Right Column: Hero + Login Card */}
            <div className="mx-auto w-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-none">
              {/* Compact Hero (Mobile & Tablet) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 space-y-3 text-center text-white sm:-mx-12 sm:mb-8 sm:space-y-3 md:-mx-24 md:mb-10 md:space-y-5 lg:hidden"
              >
                <TrustBadge />

                <HeroTitle className="text-3xl sm:text-5xl md:text-6xl" />
              </motion.div>

              {/* Login Card */}
              <motion.section
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.15 }}
                className="relative w-full rounded-2xl border border-white/60 bg-white/90 p-4 shadow-[0_30px_70px_-20px_rgba(10,25,60,0.55)] backdrop-blur-2xl sm:rounded-3xl sm:p-6 md:p-11 lg:p-9 dark:border-white/15 dark:bg-[#132440]/90"
              >
                {/* Top Accent Line */}
                <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#3B9797] to-transparent" />

                {/* Heading */}
                <div className="mb-4 sm:mb-6 md:mb-9 lg:mb-7">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3B9797] md:text-sm lg:text-xs">
                    Secure Login
                  </p>

                  <h2 className="font-[family-name:var(--font-manrope)] text-xl font-extrabold tracking-tight text-[#132440] sm:text-3xl md:text-5xl lg:text-4xl dark:text-white">
                    Welcome Back
                  </h2>

                  <p className="mt-2 text-xs leading-[1.35rem] text-[#16476A]/75 md:mt-3 md:text-lg md:leading-8 lg:mt-2 lg:text-sm lg:leading-6 dark:text-white/65">
                    Sign in to continue your journey of saving lives.
                  </p>
                </div>

                {/* Login Form */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-2.5 sm:space-y-4 md:space-y-6 lg:space-y-4"
                >
                  {/* Email */}
                  <div className="space-y-1 sm:space-y-2 md:space-y-2.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold text-[#132440] md:text-lg lg:text-sm dark:text-white/90"
                    >
                      Email Address
                    </label>

                    <div className="group relative">
                      <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#16476A]/50 transition-colors group-focus-within:text-[#3B9797] dark:text-white/40" />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={`${inputClass} pl-11 pr-4`}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1 sm:space-y-2 md:space-y-2.5">
                    <label
                      htmlFor="password"
                      className="text-xs font-semibold text-[#132440] md:text-lg lg:text-sm dark:text-white/90"
                    >
                      Password
                    </label>

                    <div className="group relative">
                      <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#16476A]/50 transition-colors group-focus-within:text-[#3B9797] dark:text-white/40" />

                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className={`${inputClass} pl-11 pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-[#16476A]/50 transition-colors hover:text-[#132440] dark:text-white/40 dark:hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {message && (
                    <div
                      role="status"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                    >
                      {message}
                    </div>
                  )}

                  {/* Remember Me + Forgot Password */}
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <label className="flex cursor-pointer items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 cursor-pointer rounded accent-[#3B9797]"
                      />

                      <span className="text-xs text-[#132440]/75 sm:text-sm dark:text-white/70">
                        Remember me
                      </span>
                    </label>

                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-[#3B9797] transition-colors hover:text-[#16476A] hover:underline hover:underline-offset-4 sm:text-sm dark:hover:text-white"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  {/* Login Button */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    className="group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#B94755]/60 bg-[#132440] px-5 text-sm font-semibold text-white shadow-md shadow-[#132440]/20 transition-all duration-300 hover:bg-[#B94755] disabled:cursor-not-allowed disabled:opacity-70 sm:h-11 md:h-14 md:text-lg lg:h-11 lg:text-sm"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        Login
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="my-3 flex items-center gap-3 sm:my-5 md:my-7 lg:my-5">
                  <span className="h-px flex-1 bg-[#132440]/10 dark:bg-white/10" />
                  <span className="text-xs font-medium uppercase tracking-wider text-[#132440]/50 md:text-sm lg:text-xs dark:text-white/50">
                    or
                  </span>
                  <span className="h-px flex-1 bg-[#132440]/10 dark:bg-white/10" />
                </div>

                {/* Google Sign In */}
                <motion.button
                  type="button"
                  onClick={handleGoogleLogin}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#132440]/15 bg-white px-5 text-sm font-semibold text-[#132440] shadow-sm transition-all duration-300 hover:border-[#3B9797] hover:shadow-md sm:h-11 md:h-14 md:text-lg lg:h-11 lg:text-sm dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#3B9797] dark:hover:bg-white/10"
                >
                  <GoogleIcon className="h-5 w-5 shrink-0" />
                  Continue with Google
                </motion.button>

                {/* Register Link */}
                <p className="mt-3 text-center text-[14px] text-[#132440]/70 sm:mt-5 sm:text-sm md:text-lg lg:text-sm dark:text-white/70">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/register"
                    className="font-bold text-[#BF092F] transition-colors hover:text-[#16476A] hover:underline hover:underline-offset-4 dark:text-[#B94755] dark:hover:text-[#3B9797]"
                  >
                    Join as Donor
                  </Link>
                </p>

                {/* Trust Message */}
                <div className="mt-3 border-t border-[#132440]/10 pt-2.5 text-center sm:mt-5 sm:pt-4 dark:border-white/10">
                  <p className="flex items-center justify-center gap-1.5 text-[10px] font-medium text-[#132440]/60 sm:text-xs md:text-base lg:text-xs dark:text-white/60">
                    <Lock className="h-3 w-3 shrink-0 text-[#3B9797]" />
                    Your safety and privacy are our priority.
                  </p>
                </div>
              </motion.section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
