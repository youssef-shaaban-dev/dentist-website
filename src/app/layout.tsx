import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Montserrat, Cairo, Tajawal, Aref_Ruqaa } from "next/font/google";
import "./globals.css";

// Local English Display Font: Zentry with ligature features
const zentry = localFont({
  src: "../../public/fonts/zentry-regular.woff2",
  variable: "--font-zentry",
  display: "swap",
  weight: "400",
  style: "normal",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// English Body Font
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "sans-serif"],
});

// Arabic Body Font (trimmed to essential weights & preloaded)
const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["Segoe UI", "Tahoma", "sans-serif"],
});

// Arabic Secondary / Modern Display Font
const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-tajawal",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["Segoe UI", "sans-serif"],
});

// Arabic Calligraphic Luxury Display Font
const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  fallback: ["Traditional Arabic", "serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A1128",
  colorScheme: "light",
};

const siteTitle = "Magnificent Smile | Modern Clinical Luxury & Implantology";
const siteDescription =
  "We are the descendants of Hesy-Ra. Magnificent Smile combines timeless Pharaonic heritage with cutting-edge dental implantology, clear aligners, and high-precision CAD/CAM laboratories.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.magnificentsmilegroup.com"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Magnificent Smile",
    "Dentist",
    "Hesy-Ra",
    "Clinical Luxury",
    "Dental Implants",
    "Clear Aligners",
    "Veneers",
    "Dental Laboratory",
    "طب أسنان فاخر",
    "حسي رع",
    "زراعة أسنان",
    "تقويم شفاف",
  ],
  authors: [{ name: "Magnificent Smile Dental Clinic" }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://www.magnificentsmilegroup.com",
    siteName: "Magnificent Smile Group",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Magnificent Smile Group",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`
        ${zentry.variable} 
        ${montserrat.variable} 
        ${cairo.variable} 
        ${tajawal.variable} 
        ${arefRuqaa.variable} 
        bg-ivory text-black
        overflow-x-hidden
      `}
      suppressHydrationWarning
    >
      <head>
        {/* Sync html dir/lang from URL before first paint to prevent RTL/LTR flash on refresh */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=window.location.pathname.split('/')[1];var l=['en','ar','de','ru','pl','fr','es','cs'];if(l.indexOf(p)!==-1){document.documentElement.lang=p;document.documentElement.dir=p==='ar'?'rtl':'ltr';}}catch(e){}})();`,
          }}
        />

        {/* Google Tag Manager Init */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              'gtm.start': new Date().getTime(),
              event: 'gtm.js'
            });
          `}
        </Script>

        {/* Google Tag Manager Script */}
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KXRDMRWS"
          strategy="afterInteractive"
        />
      </head>
      <body className="font-body bg-ivory text-[#0A1128] antialiased selection:bg-[#C8A232] selection:text-ivory">
        {children}
      </body>
    </html>
  );
}