// app/layout.js
import "./globals.css";
import { Roboto } from "next/font/google";
import AppShell from "./components/AppShell";
import { Toaster } from "react-hot-toast";
import ChatBot from "./components/ChatBot";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata = {
  title: "Best Software Courses Training Institute in Hyderabad | Teks Academy",
  description:
    "Teks Academy - Best software training institute in Hyderabad offering job-oriented courses.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: "Best Software Training Institute in Hyderabad - Teks Academy",
    alternateName: "Teks Academy",
    url: "https://teksacademy.com/",
    logo: "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/img/teksacademy_14years.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "18001204748",
      contactType: "technical support",
      contactOption: "TollFree",
      areaServed: "IN",
      availableLanguage: ["en", "Telugu", "Hindi"],
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preload font */}
        <link
          rel="preload"
          href="/_next/static/media/627d916fd739a539-s.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* ✅ Google Analytics (ONLY THIS) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PX8WDN3BHW"
        ></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PX8WDN3BHW');
            `,
          }}
        />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TTHG2VN8');`,
          }}
        />

        {/* Facebook Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '866536869761081');
              fbq('track', 'PageView');
            `,
          }}
        />

        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className={roboto.className}>
        {/* GTM noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TTHG2VN8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Facebook Pixel noscript */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=866536869761081&ev=PageView&noscript=1"
          />
        </noscript>

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 5000,
            style: {
              borderRadius: "8px",
              fontSize: "14px",
              padding: "10px 14px",
            },
            success: {
              style: {
                background: "#22c55e",
                color: "#fff",
              },
            },
            error: {
              style: {
                background: "#ef4444",
                color: "#fff",
              },
            },
          }}
        />

        <AppShell>{children}</AppShell>
        <ChatBot />
      </body>
    </html>
  );
}