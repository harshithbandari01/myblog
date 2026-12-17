import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  metadataBase: new URL("https://harshithbandari01.github.io/myblog"),
  title: {
    default: "Harshith Bandari | Cybersecurity & Technical Blog",
    template: "%s | Harshith Bandari",
  },
  description:
    "Technical articles, cybersecurity explorations, network security, SOC concepts, web application security, CTF writeups, and practical experiments by Harshith Bandari.",
  keywords: [
    "Harshith Bandari",
    "cybersecurity",
    "network security",
    "SOC operations",
    "Wireshark",
    "web application security",
    "PicoCTF writeups",
    "cryptography",
    "Linux systems",
    "H45H G4L4XY",
  ],
  authors: [{ name: "Harshith Bandari", url: "https://harshithbandari01.github.io/myblog" }],
  alternates: {
    canonical: "https://harshithbandari01.github.io/myblog",
  },
  openGraph: {
    title: "Harshith Bandari | Cybersecurity & Technical Blog",
    description:
      "Technical articles, cybersecurity explorations, network security, SOC concepts, web application security, CTF writeups, and practical experiments by Harshith Bandari.",
    type: "website",
    url: "https://harshithbandari01.github.io/myblog",
    siteName: "Harshith Bandari",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshith Bandari | Cybersecurity & Technical Blog",
    description:
      "Technical articles, cybersecurity explorations, network security, SOC concepts, web application security, CTF writeups, and practical experiments by Harshith Bandari.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Prevent caching of the HTML document itself */}
        <meta
          httpEquiv="Cache-Control"
          content="no-cache, no-store, must-revalidate"
        />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover"
        />
        {/* Always dark mode — no theme flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('dark');`,
          }}
        />
        {/* Hide page content on first visit until the loader completes.
            This runs synchronously before React hydrates so there is zero
            content flash even on direct / deep-link navigation. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem('siteLoaded')){document.documentElement.setAttribute('data-first-visit','');}}catch(e){}`,
          }}
        />
        {/* Unregister any old Service Workers directly on page load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(r){for(let i=0;i<r.length;i++){r[i].unregister()}})}`,
          }}
        />
      </head>
      <body className="bg-[var(--bg)] text-[var(--text)] font-mono antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
