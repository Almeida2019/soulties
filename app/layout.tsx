import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const siteUrl = `${protocol}://${host}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Soul Ties & The Hidden Chains",
      template: "%s | Gabaiphiwe Andrew Mogale",
    },
    description:
      "Understanding spiritual bondage and emotional attachments. Discover biblical insight and practical steps toward healing and freedom.",
    keywords: ["soul ties", "emotional healing", "spiritual growth", "Christian books", "Gabaiphiwe Andrew Mogale"],
    authors: [{ name: "Gabaiphiwe Andrew Mogale" }],
    icons: { icon: "/favicon.svg" },
    openGraph: {
      title: "Soul Ties & The Hidden Chains",
      description: "Freedom begins when hidden chains are brought into the light.",
      type: "website",
      url: siteUrl,
      images: [{ url: `${siteUrl}/og.png`, width: 1536, height: 910, alt: "Soul Ties and The Hidden Chains by Gabaiphiwe Andrew Mogale" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Soul Ties & The Hidden Chains",
      description: "Understanding spiritual bondage and emotional attachments.",
      images: [`${siteUrl}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
