import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ParticleBackground from "@/components/particle-background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FlagHunter | Cybersecurity CTF Platform",
    template: "%s | FlagHunter",
  },
  description:
    "Learn cybersecurity by solving Capture The Flag challenges, earning points, and climbing the leaderboard.",
  icons: {
    icon: "/logo-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#080d1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ParticleBackground />
        {children}
      </body>
    </html>
  );
}