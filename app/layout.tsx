import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Space_Grotesk } from "next/font/google";
import { AuthProvider } from "@/features/auth/AuthContext";
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Beshaped | Online Fitness Coaching & Training Programs";
const description =
  "Science-based coaching, personalised training programs and nutrition guidance to help you get stronger.";

// A page's own `title` is shown as "<title> | Beshaped"; pages without one use the default.
export const metadata: Metadata = {
  // Sharing images need a full address. Netlify sets URL to the site's main address.
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: { default: title, template: "%s | Beshaped" },
  description,
  openGraph: { title, description, siteName: "Beshaped", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.className} antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
