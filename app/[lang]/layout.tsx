import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getDictionary } from "@/getDictionaries";
import "./globals.css";
import { i18n, type Locale } from "@/i18n-config";
import { SITE_URL, localeUrl, ogLocale } from "@/seo-config";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const { title, description } = dict.portfolio.meta;
  const url = localeUrl(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: "Alejandro Poveda Bisquert", url: SITE_URL }],
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(i18n.locales.map((l) => [l, localeUrl(l)])),
        "x-default": SITE_URL,
      },
    },
    openGraph: {
      type: "profile",
      url,
      siteName: "Alejandro Poveda",
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: i18n.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: "/presentation/perfil.webp", width: 600, height: 600, alt: "Alejandro Poveda" }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/presentation/perfil.webp"],
    },
    robots: { index: true, follow: true },
    verification: {
      google: "Jgf0LXBEhaU7dHMHkryI0id48ncrs04qZEprmoiigkA",
    },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alejandro Poveda Bisquert",
  jobTitle: "Frontend Developer",
  url: SITE_URL,
  image: `${SITE_URL}/presentation/perfil.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Valencia", addressCountry: "ES" },
  sameAs: [
    "https://github.com/alejandropovedabisquert",
    "https://www.linkedin.com/in/alejandro-poveda-bisquert/",
  ],
  knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Accesibilidad web", "WCAG"],
};

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  return (
    <html lang={(await params).lang} className="scroll-smooth" data-scroll-behavior="smooth">
      <Analytics />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
