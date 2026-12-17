import "./globals.css";
import LayoutShell from "@/components/layout/LayoutShell";
import { siteConfig } from "@/config/site";

const logoUrl = new URL(siteConfig.logo, process.env.GITHUB_PAGES === "true" ? "https://satitech-official.github.io" : siteConfig.url).href;
const sameAs = Object.values(siteConfig.socials).filter(Boolean);
const title = "Maa Sati Tech — Quietly Distinctive Digital Work";
const description = siteConfig.description;

export const metadata = {
  applicationName: siteConfig.legalName,
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s — Maa Sati Tech",
  },
  description,
  keywords: [
    "Maa Sati Tech",
    "Maa Sati Technologies",
    "web development agency India",
    "business website development",
    "e-commerce website design",
    "Next.js portfolio",
    "UI UX design",
    "SEO website development",
    "creative technology studio",
    "Three.js web experiences",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: siteConfig.logo,
    shortcut: siteConfig.logo,
    apple: siteConfig.logo,
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description,
    images: [
      {
        url: logoUrl,
        width: 1254,
        height: 1254,
        alt: "Maa Sati Tech Pvt. Ltd. logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [logoUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#f4f1eb",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  slogan: siteConfig.tagline,
  logo: logoUrl,
  sameAs,
  email: siteConfig.contactEmail,
  contactPoint: siteConfig.contactNumbers.map((contact) => ({
    "@type": "ContactPoint",
    telephone: contact.display,
    contactType: contact.label === "Primary" ? "customer support" : "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  })),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteConfig.url}/work?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
