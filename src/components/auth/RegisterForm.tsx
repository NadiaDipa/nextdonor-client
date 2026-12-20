"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Droplet,
  Eye,
  EyeOff,
  HeartHandshake,
  ImagePlus,
  Lock,
  Mail,
  MapPin,
  Moon,
  ShieldCheck,
  Sun,
  User,
} from "lucide-react";

type District = {
  id: string;
  name: string;
  bn_name: string;
};

type Upazila = {
  id: string;
  district_id: string;
  name: string;
  bn_name: string;
};

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const roleOptions = [
  {
    value: "donor",
    label: "Donor",
    description: "Give blood",
    icon: Droplet,
    disabled: false,
  },
  {
    value: "volunteer",
    label: "Volunteer",
    description: "Help & organize",
    icon: HeartHandshake,
    disabled: false,
  },
  {
    value: "admin",
    label: "Admin",
    description: "Restricted",
    icon: ShieldCheck,
    disabled: true,
  },
];

const logoTextClass =
  "text-white transition-colors duration-200 group-hover:text-[#BF092F] group-focus-visible:text-[#BF092F] group-active:text-[#BF092F] dark:group-hover:text-[#B94755] dark:group-focus-visible:text-[#B94755] dark:group-active:text-[#B94755]";

/* Main website logo */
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

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm lg:py-2.5 text-[#132440] outline-none transition placeholder:text-slate-400 focus:border-[#3B9797] focus:ring-2 focus:ring-[#3B9797]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white";

const labelClass =
  "mb-1.5 block text-sm font-semibold text-[#132440] dark:text-slate-200";

export default function RegisterForm() {
  const [isDark, setIsDark] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [role, setRole] = useState("donor");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [districts, setDistricts] = useState<District[]>([]);
  const [upazilas, setUpazilas] = useState<Upazila[]>([]);
  const [locationLoading, setLocationLoading] = useState(true);
  const [locationError, setLocationError] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  /* Initialize theme */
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

  /* Load District and Upazila data */
  useEffect(() => {
    const loadLocationData = async () => {
      try {
        setLocationLoading(true);
        setLocationError("");

        const [districtResponse, upazilaResponse] = await Promise.all([
          fetch("/data/districts.json"),
          fetch("/data/upazilas.json"),
        ]);

        if (!districtResponse.ok || !upazilaResponse.ok) {
          throw new Error("Location data could not be loaded.");
        }

        const districtJson = await districtResponse.json();
        const upazilaJson = await upazilaResponse.json();

        const districtTable = Array.isArray(districtJson)
          ? districtJson.find(
              (item: { type?: string; name?: string; data?: unknown }) =>
                item.type === "table" && item.name === "districts",
            )
          : null;

        const upazilaTable = Array.isArray(upazilaJson)
          ? upazilaJson.find(
              (item: { type?: string; name?: string; data?: unknown }) =>
                item.type === "table" && item.name === "upazilas",
            )
          : null;

        const districtData = Array.isArray(districtTable?.data)
          ? districtTable.data
          : [];
        const upazilaData = Array.isArray(upazilaTable?.data)
          ? upazilaTable.data
          : [];

        if (!districtData.length || !upazilaData.length) {
          throw new Error("Location data has an unexpected format.");
        }

        setDistricts(districtData);
        setUpazilas(upazilaData);
      } catch {
        setLocationError(
          "Could not load location data. Please refresh the page and try again.",
        );
      } finally {
        setLocationLoading(false);
      }
    };

    loadLocationData();
  }, []);

  /* Avatar preview */
  useEffect(() => {
    if (!avatar) {
      setAvatarPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(avatar);
    setAvatarPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [avatar]);

  /* Filter Upazilas by selected District */
  const filteredUpazilas = upazilas.filter(
    (item) => Number(item.district_id) === Number(district),
  );

  const handleAvatarChange = (file: File | undefined) => {
    setMessage("");
    setMessageType("");

    if (!file) {
      setAvatar(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      setMessageType("error");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5MB.");
      setMessageType("error");
      return;
    }

    setAvatar(file);
  };

  /* Form validation */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    setMessage("");
    setMessageType("");

    if (!name.trim()) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }
    if (!email.trim()) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    if (!avatar) {
      setMessage("Please upload your profile picture.");
      setMessageType("error");
      return;
    }

    if (!bloodGroup) {
      setMessage("Please select your blood group.");
      setMessageType("error");
      return;
    }

    if (!district || !upazila) {
      setMessage("Please select your district and upazila.");
      setMessageType("error");
      return;
    }

    if (!role) {
      setMessage("Please select how you want to register.");
      setMessageType("error");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters long.");
      setMessageType("error");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setMessage("Password must contain at least one uppercase letter.");
      setMessageType("error");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setMessage("Password must contain at least one lowercase letter.");
      setMessageType("error");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setMessage("Password must contain at least one number.");
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Password and confirm password do not match.");
      setMessageType("error");
      return;
    }

    try {
      setIsLoading(true);

      // 1. Create the account (the server validates again)
      const { error } = await authClient.signUp.email({
        email: (data.email as string).trim().toLowerCase(),
        password: data.password as string,
        name: (data.name as string).trim(),
        bloodGroup,
        district,
        upazila,
        role,
      });

      if (error) {
        toast.error(error.message ?? "Registration failed");
        return;
      }

      // 2. Upload the avatar (the user is logged in now)
      const uploadData = new FormData();
      uploadData.append("image", avatar);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: uploadData,
      });

      // 3. Save the image URL to the user's profile
      if (res.ok) {
        const { imageUrl } = await res.json();
        await authClient.updateUser({ image: imageUrl });
        toast.success("Registration successful!");
      } else {
        toast.error("Account created, but photo upload failed.");
      }

      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#132440]">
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
      <div className="fixed inset-0 bg-[#132440]/15" />

      {/* Gradient Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#132440]/75 via-[#132440]/40 to-[#132440]/70 lg:bg-gradient-to-r lg:from-[#132440]/85 lg:via-[#132440]/40 lg:to-[#132440]/15" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-5 sm:px-8">
        {/* Top Navigation */}
        <header className="flex items-center justify-between">
          {/* Logo outside the form */}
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

            {/* Theme Toggle */}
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
        <div className="flex flex-1 items-center justify-center py-8 sm:py-10 lg:py-10">
          <div className="grid w-full items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-10 xl:gap-16">
            {/* Left Side (large desktop only) */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="hidden lg:block"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-md">
                <ShieldCheck size={17} className="text-[#3B9797]" />
                Be a part of something meaningful
              </div>

              <h1 className="max-w-lg text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-white xl:text-5xl">
                Be Someone&apos;s <span className="text-[#B94755]">Hope.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-white/80">
                A small act of kindness can make a big difference. Join
                NextDonor and help connect people with the gift of life.
              </p>

              {/* Every Donor Matters */}
              <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-sm backdrop-blur-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#BF092F]/20 text-[#B94755]">
                  <Droplet size={25} fill="currentColor" />
                </div>

                <div>
                  <p className="font-bold text-white">Every donor matters</p>
                  <p className="mt-1 text-sm text-white/70">
                    Your willingness to help can bring hope to someone.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Registration Form */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto w-full max-w-xl md:max-w-2xl lg:max-w-none"
            >
              {/* Mobile + Tablet Heading */}
              <div className="mb-12 mt-4 text-center sm:mb-14 lg:hidden">
                <div className="mb-5 hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-md sm:inline-flex md:px-5 md:py-2.5 md:text-base">
                  <ShieldCheck size={17} className="text-[#3B9797]" />
                  Be a part of something meaningful
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                  Be Someone&apos;s{" "}
                  <span className="text-[#B94755]">Hope.</span>
                </h1>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/85 sm:text-base md:mt-5 md:max-w-xl md:text-lg md:leading-8">
                  A small act of kindness can make a big difference. Create your
                  account and help connect people with the gift of life.
                </p>
              </div>

              {/* Form Card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/95 shadow-[0_30px_70px_-20px_rgba(10,25,60,0.55)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#132440]/95">
                {/* Thin Top Accent Line */}
                <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#3B9797] to-transparent" />

                <div className="p-6 sm:p-8 lg:p-6">
                  {/* Heading */}
                  <div className="mb-5 lg:mb-4">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3B9797]">
                      Join NextDonor
                    </p>

                    <h2 className="text-2xl font-extrabold text-[#132440] dark:text-white">
                      Create Account
                    </h2>

                    <p className="mt-2 text-sm text-[#16476A]/75 dark:text-white/65">
                      Fill in your details to get started.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4 lg:space-y-3"
                  >
                    {/* Name and Email */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className={labelClass}>
                          Full Name
                        </label>

                        <div className="relative">
                          <User
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#16476A]/50 dark:text-white/40"
                          />

                          <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={`${inputClass} pl-11`}
                            required
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email Address
                        </label>

                        <div className="relative">
                          <Mail
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#16476A]/50 dark:text-white/40"
                          />

                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="example@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`${inputClass} pl-11`}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Avatar */}
                    <div>
                      <span className={labelClass}>Profile Picture</span>

                      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white/50 p-3 lg:p-2.5 transition hover:border-[#3B9797] dark:border-slate-600 dark:bg-slate-800/50">
                        <div className="relative flex h-12 w-12 lg:h-10 lg:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#3B9797]/10 text-[#3B9797]">
                          {avatarPreview ? (
                            <Image
                              src={avatarPreview}
                              alt="Profile preview"
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          ) : (
                            <ImagePlus size={23} />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#132440] dark:text-white">
                            {avatar ? avatar.name : "Upload your picture"}
                          </p>

                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            JPG, PNG or other image formats. Maximum 5MB.
                          </p>
                        </div>

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleAvatarChange(e.target.files?.[0])
                          }
                        />
                      </label>
                    </div>

                    {/* Register As (full width, icon cards) */}
                    <fieldset>
                      <legend className={labelClass}>Register As</legend>

                      <div
                        role="radiogroup"
                        aria-label="Register as"
                        className="grid grid-cols-3 gap-2.5"
                      >
                        {roleOptions.map((option) => {
                          const selected = role === option.value;
                          const Icon = option.icon;

                          return (
                            <button
                              key={option.value}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              disabled={option.disabled}
                              onClick={() => setRole(option.value)}
                              className={`relative flex flex-col items-center gap-1.5 lg:gap-1 rounded-xl border px-2 py-3.5 lg:py-2.5 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9797]/50 ${
                                option.disabled
                                  ? "cursor-not-allowed border-slate-200 bg-slate-100/70 opacity-60 dark:border-slate-700 dark:bg-slate-800/60"
                                  : selected
                                    ? "border-[#3B9797] bg-[#3B9797]/10 ring-2 ring-[#3B9797]/25"
                                    : "border-slate-200 bg-white/70 hover:-translate-y-0.5 hover:border-[#3B9797] hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/60"
                              }`}
                            >
                              {/* Selected check badge */}
                              {selected && (
                                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#3B9797] text-white">
                                  <Check size={11} strokeWidth={3} />
                                </span>
                              )}

                              {/* Locked badge */}
                              {option.disabled && (
                                <span className="absolute right-1.5 top-1.5 text-slate-400 dark:text-slate-500">
                                  <Lock size={12} />
                                </span>
                              )}

                              <span
                                className={`flex h-10 w-10 lg:h-8 lg:w-8 items-center justify-center rounded-full transition ${
                                  selected
                                    ? "bg-[#3B9797] text-white shadow-md shadow-[#3B9797]/30"
                                    : option.disabled
                                      ? "bg-slate-200 text-slate-400 dark:bg-slate-700 dark:text-slate-500"
                                      : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300"
                                }`}
                              >
                                <Icon
                                  size={20}
                                  fill={
                                    selected && option.value === "donor"
                                      ? "currentColor"
                                      : "none"
                                  }
                                />
                              </span>

                              <span
                                className={`text-sm font-bold ${
                                  option.disabled
                                    ? "text-slate-400 dark:text-slate-500"
                                    : "text-[#132440] dark:text-white"
                                }`}
                              >
                                {option.label}
                              </span>

                              <span className="text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                                {option.description}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* Blood Group (chips) */}
                    <fieldset>
                      <legend className={labelClass}>Blood Group</legend>

                      <div
                        role="radiogroup"
                        aria-label="Blood group"
                        className="grid grid-cols-4 gap-2 sm:grid-cols-8"
                      >
                        {bloodGroups.map((group) => {
                          const selected = bloodGroup === group;

                          return (
                            <button
                              key={group}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setBloodGroup(group)}
                              className={`rounded-lg border py-2.5 lg:py-2 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9797]/50 ${
                                selected
                                  ? "border-[#BF092F] bg-[#BF092F] text-white shadow-md shadow-[#BF092F]/25"
                                  : "border-slate-200 bg-white/70 text-[#132440] hover:border-[#BF092F] hover:text-[#BF092F] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                              }`}
                            >
                              {group}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* District and Upazila */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="district" className={labelClass}>
                          District
                        </label>

                        <div className="relative">
                          <MapPin
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <select
                            id="district"
                            name="district"
                            value={district}
                            onChange={(e) => {
                              setDistrict(e.target.value);
                              setUpazila("");
                            }}
                            className={`${inputClass} pl-9`}
                            required
                            disabled={locationLoading || !!locationError}
                          >
                            <option value="">
                              {locationLoading
                                ? "Loading districts..."
                                : "Select district"}
                            </option>

                            {districts.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="upazila" className={labelClass}>
                          Upazila
                        </label>

                        <div className="relative">
                          <MapPin
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <select
                            id="upazila"
                            name="upazila"
                            value={upazila}
                            onChange={(e) => setUpazila(e.target.value)}
                            className={`${inputClass} pl-9`}
                            required
                            disabled={!district || locationLoading}
                          >
                            <option value="">
                              {!district
                                ? "Select district first"
                                : "Select upazila"}
                            </option>

                            {filteredUpazilas.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {locationError && (
                      <p className="text-xs text-red-600 dark:text-red-400">
                        {locationError}
                      </p>
                    )}

                    {/* Password and Confirm Password */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Password */}
                      <div>
                        <label htmlFor="password" className={labelClass}>
                          Password
                        </label>

                        <div className="relative">
                          <Lock
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="Min. 8 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`${inputClass} px-11`}
                            minLength={8}
                            required
                          />

                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#3B9797]"
                          >
                            {showPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label htmlFor="confirmPassword" className={labelClass}>
                          Confirm Password
                        </label>

                        <div className="relative">
                          <Lock
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="Re-enter password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className={`${inputClass} px-11`}
                            required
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
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#3B9797]"
                          >
                            {showConfirmPassword ? (
                              <EyeOff size={18} />
                            ) : (
                              <Eye size={18} />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Feedback */}
                    {message && (
                      <div
                        role="status"
                        className={`rounded-xl px-4 py-3 text-sm ${
                          messageType === "success"
                            ? "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                            : "border border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                        }`}
                      >
                        {message}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#132440] px-5 py-3.5 lg:py-3 text-sm font-bold text-white shadow-md shadow-[#132440]/20 transition hover:bg-[#B94755] focus:outline-none focus:ring-2 focus:ring-[#3B9797] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? "Creating..." : "Create Account"}
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </form>

                  {/* Login Link */}
                  <p className="mt-5 lg:mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="font-bold text-[#BF092F] transition hover:text-[#B94755]"
                    >
                      Login
                    </Link>
                  </p>

                  {/* Trust Message */}
                  <div className="mt-4 lg:mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
                    <ShieldCheck size={15} />
                    Your information will be kept secure.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
