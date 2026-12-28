import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import "./flair.css";
import "./interior.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vigortech.org"),
  twitter: { card: "summary_large_image" },
  title: {
    default: "VigorTech | Mobile, web and AI engineering",
    template: "%s | VigorTech",
  },
  description:
    "Explore VigorTech’s work in mobile security, web development and AI, from Hexarlabs and Nervus to The Shop by Udy.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="font"
          href="/fonts/inter.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
