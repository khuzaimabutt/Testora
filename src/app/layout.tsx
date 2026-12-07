import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import "./motion.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Archivo({ subsets: ["latin"], variable: "--font-heading", axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  title: "Testora",
  description: "Timed practice tests with an instant score. Try a sample test, no sign-up needed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${heading.variable} font-sans`}>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <ClerkProvider
          appearance={{ variables: { colorPrimary: "#BF2B62" } }}
          localization={{
            signIn: { start: { subtitle: "to continue to Testora" } },
            signUp: { start: { subtitle: "to continue to Testora" }, emailCode: { subtitle: "to continue to Testora" } },
          }}
        >
          {children}
          <Toaster />
        </ClerkProvider>
      </body>
    </html>
  );
}
