import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sohail Aman — Senior Frontend Developer | VibeDev",
  description:
    "Senior frontend developer from Gilgit Baltistan, Pakistan. React, Next.js, Electron & PWA specialist building products for global clients.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* suppressHydrationWarning: browser extensions (Grammarly, password managers) inject
          data-gr-c-s-check-loaded, data-gr-ext-installed, fdprocessedid etc. onto <body> and form
          elements before React hydrates. We accept those as extension-side mutations, not ours. */}
      <body className="noise" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
