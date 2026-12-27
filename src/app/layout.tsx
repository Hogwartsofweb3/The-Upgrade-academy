import type { Metadata, Viewport } from "next";
import { Manrope, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#191919",
};

export const metadata: Metadata = {
  title: "The Upgrade Academy — The Ordered Life | 12-Month Mentorship",
  description:
    "A 12-month structured mentorship journey founded by Dr. Joshua Agunbiade that upgrades your vision, relationships, discipline, and results. Become More.",
  keywords: [
    "The Upgrade Academy",
    "The Ordered Life",
    "Dr. Joshua Agunbiade",
    "12-Month Mentorship",
    "Personal Development Nigeria",
    "Leadership Coaching",
  ],
  openGraph: {
    title: "The Upgrade Academy — The Ordered Life",
    description:
      "A 12-month mentorship journey that upgrades your vision, relationships, and results. Open cohort enrollment — first come, first served.",
    type: "website",
    locale: "en_NG",
    siteName: "The Upgrade Academy",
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
      className={`${manrope.variable} ${libreBaskerville.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-warm-white text-charcoal font-sans antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
