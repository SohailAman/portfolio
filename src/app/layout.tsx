import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PwaBoot } from "@/components/pwa/pwa-boot";
import { CustomCursor } from "@/components/common/custom-cursor";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Sohail Aman — Senior Frontend Developer | VibeDev",
  description:
    "Senior frontend developer from Gilgit Baltistan, Pakistan. React, Next.js, Electron & PWA specialist building products for global clients.",
  applicationName: "VibeDev",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "VibeDev",
  },
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#06080F",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans dark", geist.variable)}>
      {/* suppressHydrationWarning: browser extensions (Grammarly, password managers) inject
          data-gr-c-s-check-loaded, data-gr-ext-installed, fdprocessedid etc. onto <body> and form
          elements before React hydrates. We accept those as extension-side mutations, not ours. */}
      <body className="noise safe-pad" suppressHydrationWarning>
        <TooltipProvider delay={120}>
          <PwaBoot />
          <CustomCursor />
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
