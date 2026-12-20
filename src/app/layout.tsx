
import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import ConditionalNavbar from "@/components/shared/ConditionalNavbar";
import BackToTop from "@/components/shared/BackToTop";
import { Toaster } from "react-hot-toast";


const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextDonor | Blood Donation Platform",
  description: "NextDonor connects blood donors with people who need blood.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConditionalNavbar/>
        {children}
        <Toaster/>
        <BackToTop/>
      </body>
    </html>
  );
}
