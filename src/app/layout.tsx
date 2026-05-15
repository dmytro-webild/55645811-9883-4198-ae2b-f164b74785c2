import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Taberna El Tapeito | Authentic Tapas & Mediterranean Vibes in Torrox Costa',
  description: 'Enjoy authentic tapas, seafood, and cocktails at Taberna El Tapeito in Torrox Costa, Málaga. Experience the best beachfront vibes, live music, and sea views.',
  openGraph: {
    "title": "Taberna El Tapeito | Beachfront Tapas in Torrox Costa",
    "description": "Authentic Spanish food, cocktails, and live music by the Mediterranean sea.",
    "siteName": "Taberna El Tapeito"
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
