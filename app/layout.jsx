import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/archivo";
import "@fontsource/league-spartan/latin-900.css";
import "./globals.css";

import { site, absoluteUrl, languageAlternates } from "@/lib/site";
import { organizationLd, JsonLd } from "@/lib/jsonld";
import ArtBackground from "@/components/ArtBackground";
import Header from "@/components/Header";
import SideIndex from "@/components/SideIndex";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Analytics from "@/components/Analytics";

const s = site.site;
const seo = site.seo || {};

export const metadata = {
  metadataBase: new URL(s.url),
  title: { default: s.title, template: s.titleTemplate },
  description: s.description,
  keywords: s.keywords,
  applicationName: s.name,
  authors: [{ name: s.name }],
  creator: s.name,
  publisher: s.name,
  alternates: { canonical: "/", languages: languageAlternates("/") },
  verification: {
    ...(seo.googleSiteVerification ? { google: seo.googleSiteVerification } : {}),
    ...(seo.bingSiteVerification ? { other: { "msvalidate.01": seo.bingSiteVerification } } : {}),
  },
  openGraph: {
    type: "website",
    locale: s.locale,
    alternateLocale: ["es_US", "es_MX", "es_PA", "es_CO", "en_US"],
    url: "/",
    siteName: s.name,
    title: s.title,
    description: s.description,
    images: [{ url: absoluteUrl(s.ogImage), width: 1200, height: 630, alt: s.ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: s.title,
    description: s.description,
    images: [absoluteUrl(s.ogImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
  category: "marketing",
};

export const viewport = {
  themeColor: s.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

function themeCss() {
  const { colors, fonts } = site.design.theme;
  const vars = Object.entries(colors)
    .map(([k, v]) => `--c-${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}:${v};`)
    .join("");
  return `:root{${vars}--f-display:${fonts.display};--f-body:${fonts.body};--f-headline:${fonts.headline || fonts.display};}`;
}

export default function RootLayout({ children }) {
  const ga = seo.googleAnalyticsId;
  const gtm = seo.googleTagManagerId;
  return (
    <html lang={s.lang} className="no-js" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <link rel="preload" as="image" href={site.brand.logo} type="image/webp" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.replace('no-js','js')",
          }}
        />
        {gtm ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`,
            }}
          />
        ) : null}
        {ga ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{send_page_view:true});`,
              }}
            />
          </>
        ) : null}
        <JsonLd data={organizationLd()} />
      </head>
      <body>
        {gtm ? (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="gtm" />
          </noscript>
        ) : null}
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <ArtBackground />
        <Header />
        <SideIndex />
        <SmoothScroll enabled={site.design.motion.smoothScroll} />
        <main id="contenido">{children}</main>
        <WhatsAppFloat />
        <Analytics enabled={Boolean(ga || gtm)} />
      </body>
    </html>
  );
}
