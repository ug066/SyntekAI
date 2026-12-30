import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UtmCapture from "@/components/UtmCapture";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal"],
  variable: "--font-poppins",
  display: "swap",
});

const siteTitle = "Syntek AI | AI Trading Tools For Smarter Decisions";
const siteDescription =
  "Syntek AI gives you seven trading tools in one place. Analyze markets with AI, practice with virtual funds, build and backtest strategies, and manage risk before you trade real money.";

export const metadata: Metadata = {
  metadataBase: new URL("https://official-syntekai.com"),
  title: {
    default: siteTitle,
    template: "%s | Syntek AI",
  },
  description: siteDescription,
  keywords: [
    "Syntek AI",
    "AI trading",
    "AI trading platform",
    "AI market analysis",
    "AI chart analysis",
    "paper trading simulator",
    "trading strategy builder",
    "AI trading signals",
    "backtesting strategies",
    "trading risk management",
    "learn trading",
    "free trading tools",
  ],
  authors: [{ name: "Syntek AI" }],
  creator: "Syntek AI",
  publisher: "Syntek AI",
  verification: {
    google: "LMJ6usoqMASOEYLAQxlWTYCW9WiJ8OXD-9RTg3M6cR0",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://official-syntekai.com",
    siteName: "Syntek AI",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/Syntek-Ai-Logo.webp",
        width: 512,
        height: 512,
        alt: "Syntek AI logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/Syntek-Ai-Logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Syntek AI",
  url: "https://official-syntekai.com",
  logo: "https://official-syntekai.com/Syntek-Ai-Logo.webp",
  description: siteDescription,
  sameAs: ["https://x.com/syntekai", "https://linkedin.com/company/syntekai"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body className={`${poppins.variable} font-sans antialiased`} suppressHydrationWarning>
        <link rel="preload" as="image" href="/Syntek-Ai-Logo.webp" fetchPriority="high" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  window.addEventListener('load', function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-ND78X9MV';
    document.head.appendChild(s);
  });`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <UtmCapture />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
