import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ToastProvider } from "@/components";
import StyledComponentsRegistry from "@/lib/registry";
import { ThemeProvider } from "@/styles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BIX Financial",
    template: "%s · BIX Financial",
  },
  description:
    "Analyze balances, revenue, expenses, and transactions with BIX Financial.",
};

/**
 * Runs before paint to apply the saved (or system) color scheme to <html>,
 * so there's no flash of the wrong theme on load. Mirrors `THEME_STORAGE_KEY`
 * and the `dark` class used by the styled-components theme.
 */
const themeScript = `(function(){try{var s=localStorage.getItem('theme');if(s!=='light'&&s!=='dark'){s=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}var e=document.documentElement;e.classList.toggle('dark',s==='dark');e.style.colorScheme=s;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <StyledComponentsRegistry>
          <ThemeProvider>
            <ToastProvider>{children}</ToastProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
