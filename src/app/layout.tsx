import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { KeyboardViewport } from "@/components/ui/keyboard-viewport";
import { PwaBoot } from "@/components/pwa/pwa-boot";


export const metadata: Metadata = {
  title: "Sohail Aman — Web & Mobile App Developer | VibeDev",
  description:
    "Web and mobile app developer building SaaS and AI products with React, Next.js, React Native, Expo, Supabase and Clerk.",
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
          <KeyboardViewport />
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
