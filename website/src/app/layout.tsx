import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PwaRegister } from "../components/pwa-register";
import { MagneticButtons } from "../components/magnetic-buttons";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const metadataBase = new URL("/", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
const absolute = (path: string) => new URL(path, metadataBase).toString();

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "@mannish01/pixis-react — pixel-art React icons + brand logos",
  description:
    "935 icons for React: 316 pixel-art 16×16 icons plus 397 monochrome brand marks and 222 brand-color variants at 32×32 (24 editing, 206 developer, 145 domains/services, and 22 messaging). Install the npm package, search, preview, copy, or download any icon.",
  metadataBase: metadataBase,
  openGraph: {
    title: "@mannish01/pixis-react — pixel-art React icons + brand logos",
    description:
      "935 icons for React: 316 pixel-art 16×16 icons plus 397 monochrome brand marks and 222 brand-color variants at 32×32 (24 editing, 206 developer, 145 domains/services, and 22 messaging), distributed as a tree-shakable npm package.",
    type: "website",
    url: absolute(`${basePath}/`),
    siteName: "pixis",
    images: [
      {
        url: absolute(`${basePath}/og.png`),
        width: 1200,
        height: 630,
        alt: "pixis — pixel-perfect icons for React",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "@mannish01/pixis-react — pixel-art React icons + brand logos",
    description:
      "935 icons for React: 316 pixel-art 16×16 icons plus 397 monochrome brand marks and 222 brand-color variants, distributed as a tree-shakable npm package.",
    images: [absolute(`${basePath}/og.png`)],
  },
  alternates: {
    canonical: absolute(`${basePath}/`),
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: absolute(`${basePath}/manifest.webmanifest`),
  applicationName: "pixis",
  icons: {
    icon: [
      { url: absolute(`${basePath}/favicon.svg`), type: "image/svg+xml" },
      { url: absolute(`${basePath}/icon-192.png`), sizes: "192x192", type: "image/png" },
    ],
    apple: absolute(`${basePath}/apple-touch-icon.png`),
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-title": "pixis",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}',
          }}
        />
        <PwaRegister />
        <MagneticButtons />
        {children}
      </body>
    </html>
  );
}