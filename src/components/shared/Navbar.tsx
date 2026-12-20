"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Moon, Sun, Menu } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const beforeLoginLinks = [
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const afterLoginLinks = [
  { name: "Donation Requests", href: "/donation-requests" },
  { name: "Funding", href: "/funding" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const logoTextClass =
  "transition-colors duration-200 group-hover:text-[#BF092F] group-active:text-[#BF092F] dark:group-hover:text-[#B94755] dark:group-active:text-[#B94755]";

/* Shared logo for desktop header and mobile menu */
function NavLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="NextDonor home"
      className="group flex shrink-0 items-baseline text-2xl font-extrabold tracking-tight text-foreground"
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
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  // Read the current session (updates automatically)
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session;

  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = isLoggedIn ? afterLoginLinks : beforeLoginLinks;

  const isRegisterPage = pathname === "/register";
  const isLoginPage = pathname === "/login";

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      setIsDark(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;

    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  const isActiveLink = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const joinButtonClass = `group h-10 rounded-full border border-[#BF092F] px-4 text-sm font-semibold text-[#F7F8F4] transition-all duration-300 hover:border-[#BF092F] hover:bg-[#BF092F] active:border-[#BF092F] active:bg-[#BF092F] focus-visible:border-[#BF092F] focus-visible:bg-[#BF092F] dark:hover:border-[#B94755] dark:hover:bg-[#B94755] dark:active:border-[#B94755] dark:active:bg-[#B94755] dark:focus-visible:border-[#B94755] dark:focus-visible:bg-[#B94755] sm:h-11 sm:px-6 ${
    isRegisterPage ? "bg-[#BF092F] dark:bg-[#B94755]" : "bg-[#132440]"
  }`;

  const loginButtonClass = `h-10 rounded-full border px-4 text-sm font-semibold transition-all duration-300 sm:h-11 sm:px-5 ${
    isLoginPage
      ? "border-[#BF092F] bg-[#BF092F]/10 text-[#BF092F] dark:border-[#B94755] dark:bg-[#B94755]/10 dark:text-[#B94755]"
      : "border-[#16476A]/30 bg-transparent text-foreground hover:border-[#BF092F] hover:bg-[#BF092F] hover:text-white dark:border-white/25 dark:hover:border-[#B94755] dark:hover:bg-[#B94755] dark:hover:text-white"
  }`;

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(error.message ?? "Logout failed");
      return;
    }

    toast.success("Logged out");
    router.push("/login");
    router.refresh();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-foreground/10 bg-background/90 backdrop-blur-xl transition-all duration-300 ${
        isScrolled ? "shadow-md" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-5 lg:px-8 ${
          isScrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Logo */}
        <NavLogo />

        {/* Desktop and Tablet Navigation */}
        <nav className="hidden items-center gap-3 md:flex lg:gap-6 xl:gap-8">
          {navLinks.map((link) => {
            const isActive = isActiveLink(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative whitespace-nowrap py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                  isActive
                    ? "text-[#BF092F] dark:text-[#B94755]"
                    : "text-foreground hover:text-[#BF092F] dark:hover:text-[#B94755]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#BF092F] transition-all duration-300 dark:bg-[#B94755] ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop and Tablet Actions */}
        <div className="hidden items-center gap-2 md:flex lg:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-9 w-9 rounded-full text-foreground transition-colors hover:bg-[#BF092F]/10 hover:text-[#BF092F] dark:hover:bg-[#B94755]/10 dark:hover:text-[#B94755] lg:h-10 lg:w-10"
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {isPending ? (
            // Placeholder while the session loads (prevents flicker)
            <div className="h-9 w-9 lg:h-10 lg:w-10" />
          ) : isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button className="rounded-full outline-none ring-offset-background transition-opacity hover:opacity-80">
                    <Avatar className="h-9 w-9 border border-foreground/10 lg:h-10 lg:w-10">
                      <AvatarImage
                        src={session?.user.image ?? undefined}
                        alt={session?.user.name ?? "User"}
                      />
                      <AvatarFallback className="bg-[#16476A] font-semibold text-white">
                        {session?.user.name?.charAt(0).toUpperCase() ?? "ND"}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                }
              />

              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem onClick={handleLogout}>
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => router.push("/login")}
                className={loginButtonClass}
              >
                Login
              </Button>

              <Button
                onClick={() => router.push("/register")}
                className={joinButtonClass}
              >
                Join as Donor
                <ArrowRight className="ml-2 h-4 w-4 text-[#F7F8F4] transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-10 w-10 rounded-full text-foreground hover:bg-[#BF092F]/10 hover:text-[#BF092F] dark:hover:bg-[#B94755]/10 dark:hover:text-[#B94755]"
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="h-10 w-10 rounded-full text-foreground hover:bg-[#BF092F]/10 hover:text-[#BF092F] dark:hover:bg-[#B94755]/10 dark:hover:text-[#B94755]"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              }
            />

            <SheetContent
              side="right"
              className="w-[300px] border-l border-foreground/10 bg-background px-6"
            >
              <div className="mt-10 flex flex-col gap-7">
                {/* Mobile Logo */}
                <NavLogo onClick={() => setMobileMenuOpen(false)} />

                {/* Mobile Navigation */}
                <nav className="flex flex-col gap-5">
                  {navLinks.map((link) => {
                    const isActive = isActiveLink(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={`group relative w-fit pb-2 text-base font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-[#BF092F] dark:text-[#B94755]"
                            : "text-foreground hover:text-[#BF092F] dark:hover:text-[#B94755]"
                        }`}
                      >
                        {link.name}

                        <span
                          className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ${
                            isActive
                              ? "w-full bg-[#BF092F] dark:bg-[#B94755]"
                              : "w-0 bg-[#BF092F] group-hover:w-full dark:bg-[#B94755]"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </nav>

                <div className="border-t border-foreground/10 pt-6">
                  {isPending ? (
                    // Placeholder while the session loads
                    <div className="h-12" />
                  ) : isLoggedIn ? (
                    <div className="flex flex-col gap-5">
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-medium text-foreground transition-colors hover:text-[#BF092F] dark:hover:text-[#B94755]"
                      >
                        Dashboard
                      </Link>

                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          handleLogout();
                        }}
                        className="text-left font-medium text-foreground transition-colors hover:text-[#BF092F] dark:hover:text-[#B94755]"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          router.push("/login");
                        }}
                        className={`${loginButtonClass} w-full`}
                      >
                        Login
                      </Button>

                      <Button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          router.push("/register");
                        }}
                        className={`${joinButtonClass} relative h-12 w-full justify-center`}
                      >
                        Join as Donor
                        <ArrowRight className="absolute right-5 h-4 w-4 text-[#F7F8F4] transition-transform duration-300 group-hover:translate-x-1" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}