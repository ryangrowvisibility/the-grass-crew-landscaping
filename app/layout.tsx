import type { Metadata } from "next";
import { Anton, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Grass Crew Landscaping | Brampton Landscaping & Lawn Care",
  description:
    "Brampton's landscaping team that transforms outdoor spaces completely. Lawn cutting, edging, garden cleanup, and full outdoor transformations. Punctual, precise, fair pricing. Call 437-246-9572.",
  openGraph: {
    title: "The Grass Crew Landscaping | Brampton Landscaping",
    description:
      "Transforming Brampton outdoor spaces start to finish. Lawn cutting, edging, cleaning, full landscaping. Call 437-246-9572.",
    images: ["/images/photo1.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${hanken.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
