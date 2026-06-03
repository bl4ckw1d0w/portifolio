import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://luanacordeiro.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Luana Cordeiro | NOC Analyst, Cybersecurity Professional and Golang Developer",
  description:
    "Professional portfolio of Luana Cordeiro, a Brazilian technology engineer focused on NOC operations, cybersecurity, Golang, AWS, networking and relocation opportunities in Spain and Europe.",
  keywords: [
    "Luana Cordeiro",
    "NOC Analyst",
    "Cybersecurity Professional",
    "Golang Developer",
    "AWS",
    "Networking",
    "Brazilian technology professional",
    "Spain relocation",
    "European Union tech jobs"
  ],
  authors: [{ name: "Luana Cordeiro" }],
  creator: "Luana Cordeiro",
  openGraph: {
    title: "Luana Cordeiro | Technology Portfolio",
    description:
      "NOC Analyst, Cybersecurity Professional, Golang Developer and AWS Cloud Enthusiast available for opportunities in Spain and Europe.",
    url: siteUrl,
    siteName: "Luana Cordeiro Portfolio",
    images: [{ url: "/images/luana-portrait.webp", width: 1024, height: 1024, alt: "Luana Cordeiro professional portrait" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Luana Cordeiro | Technology Portfolio",
    description: "NOC, Cybersecurity, Golang and AWS professional available for Spain and Europe."
  },
  alternates: {
    canonical: siteUrl
  }
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
