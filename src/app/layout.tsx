import type { Metadata } from "next";
import {
  DM_Sans,
  Instrument_Sans,
  Plus_Jakarta_Sans,
  Red_Hat_Display,
  Rubik,
  Wix_Madefor_Display,
} from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const wixMadeforDisplay = Wix_Madefor_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-wix-madefor-display",
  display: "swap",
});

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-red-hat-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Sakshi Khichar | MD – DVL | Junior Resident",
  description:
    "Dr. Sakshi Khichar — A dedicated medical professional with clinical experience at AIIMS New Delhi, committed to providing quality patient care through effective clinical assessment, diagnosis and patient management.",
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
      className={`${rubik.variable} ${plusJakartaSans.variable} ${dmSans.variable} ${instrumentSans.variable} ${wixMadeforDisplay.variable} ${redHatDisplay.variable} scroll-smooth`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400..700,0..1,0"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-white text-[#191B24] antialiased selection:bg-[#71513D]/15 selection:text-[#71513D]"
      >
        {children}
      </body>
    </html>
  );
}
