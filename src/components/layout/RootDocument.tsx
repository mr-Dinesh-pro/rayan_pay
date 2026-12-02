import type { ReactNode } from "react";
import { IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono } from "next/font/google";
import { getDictionary, type Locale } from "@/lib/i18n";
import { ModalProvider } from "@/components/ui/ModalContext";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-arabic",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dict.dir}
      className={`${inter.variable} ${ibmPlexArabic.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#f8f9f5] text-[#17251f] antialiased">
        <ModalProvider dict={dict}>{children}</ModalProvider>
      </body>
    </html>
  );
}
