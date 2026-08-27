import type { Metadata } from "next";
import localFont from "next/font/local";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit-google",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const beautiqueDisplay = localFont({
  src: [
    {
      path: "../fonts/BeautiqueDisplay-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/BeautiqueDisplay-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/BeautiqueDisplay-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/BeautiqueDisplay-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../fonts/BeautiqueDisplay-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/BeautiqueDisplay-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-beautique-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dermosculpt Aesthetics | Skin, Hair Restoration & Body Sculpting Hyderabad",
  description:
    "Premier aesthetic & medical dermatology clinic in Hyderabad. Advanced hair transplants (FUE/FUT), hydrafacials, skin rejuvenation, and body contouring by board-certified specialists.",
  keywords: [
    "Dermosculpt",
    "Dermosculpt Aesthetics",
    "Dermatologist Hyderabad",
    "Hair Transplant Hyderabad",
    "FUE Hair Transplant",
    "Hydrafacial Hyderabad",
    "Fat Reduction",
    "Skin Clinic Gowlidoddy",
    "Skin Clinic Gachibowli",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${beautiqueDisplay.variable} h-full antialiased`}
    >
      <body className="h-full font-body bg-[#0C1222] text-white selection:bg-[#0A84B6]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

