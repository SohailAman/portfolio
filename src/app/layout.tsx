import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PwaBoot } from "@/components/pwa/pwa-boot";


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
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f7f8fa" }, { media: "(prefers-color-scheme: dark)", color: "#101218" }],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="font-sans">
      {/* suppressHydrationWarning: browser extensions (Grammarly, password managers) inject
          data-gr-c-s-check-loaded, data-gr-ext-installed, fdprocessedid etc. onto <body> and form
          elements before React hydrates. We accept those as extension-side mutations, not ours. */}
      <body className="noise safe-pad" suppressHydrationWarning>
        <TooltipProvider delay={120}>
          <PwaBoot />
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
