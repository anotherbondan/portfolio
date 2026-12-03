import type { Metadata } from "next";
import { Geist_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion";
import Navbar from "@/components/elements/Navbar";
import Footer from "@/components/elements/Footer";
import ScrollProgressBar from "@/components/elements/ScrollProgressBar";
import StartupSplash from "@/components/elements/StartupSplash";
import { ThemeProvider } from "@/components/theme-provider";
import { ColorThemeProvider } from "@/components/color-theme-provider";
import { siteTitle, siteUrl } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  preload: false,
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Ananda Gautama SK",
  },
  description:
    "Portfolio of Ananda Gautama SK, a Full-Stack Developer and Software Engineer specializing in building scalable web applications and elegant user interfaces.",
  keywords: [
    "Ananda Gautama",
    "Ananda Gautama SK",
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "CS Student",
    "Universitas Indonesia",
  ],
  authors: [{ name: "Ananda Gautama SK", url: siteUrl }],
  creator: "Ananda Gautama SK",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description:
      "Explore the portfolio, projects, and professional journey of Ananda Gautama SK, a passionate Software Engineer.",
    url: siteUrl,
    siteName: "Ananda Gautama SK Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description:
      "Explore the portfolio, projects, and professional journey of Ananda Gautama SK, a passionate Software Engineer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="scroll-pt-24 scroll-smooth motion-reduce:scroll-auto! [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:data-[cursor-active]:cursor-none! [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:data-[cursor-active]:[&_*]:cursor-none!"
    >
      <body
        className={`${outfit.variable} ${plusJakartaSans.variable} ${geistMono.variable} antialiased`}
      >
        <ColorThemeProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <StartupSplash />
            <MotionProvider>
              <a
                href="#main"
                className="fixed top-[-100px] left-4 z-[150] bg-background p-3 focus:top-3"
              >
                Skip to content
              </a>
              <ScrollProgressBar />
              <Navbar />
              {children}
              <Footer />
            </MotionProvider>
          </ThemeProvider>
        </ColorThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
