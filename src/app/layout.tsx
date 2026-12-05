import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, Manrope } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhishek-portfolio-rouge-three.vercel.app"),
  title: {
    default: "Abhishek Kumar — AI Video Editor & Motion Designer",
    template: "%s — Abhishek Kumar",
  },
  description:
    "Portfolio of Abhishek Kumar, an AI Video Editor and Motion Designer crafting educational films, promotional content, and cinematic visual stories. B.Tech CSE, Galgotias University. Greater Noida, India.",
  openGraph: {
    title: "Abhishek Kumar — AI Video Editor & Motion Designer",
    description:
      "AI-assisted video editing, cinematic storytelling, and motion design for educational experiences and brands.",
    type: "website",
    locale: "en_IN",
    siteName: "Abhishek Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar — AI Video Editor & Motion Designer",
    description:
      "AI-assisted video editing, cinematic storytelling, and motion design for educational experiences and brands.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full bg-[#F6F4EF] text-[#111111] antialiased">
        <SiteHeader />
        <main className="pt-[72px] sm:pt-20">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
