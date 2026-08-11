import { Inter } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "HMS Auth Service",
    template: "%s | HMS Auth Service",
  },
  description: "Hospital Management System - Authentication Service",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-slate-50 antialiased`}
      >
        {children}

        <Toaster
          position="top-right"
          richColors
          closeButton
          expand
          duration={3000}
        />
      </body>
    </html>
  );
}
