import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hp-domon.vercel.app"),
  title: {
    default: "土紋 | 弘前の津軽郷土料理と地酒「豊盃」の店",
    template: "%s | 土紋",
  },
  description:
    "青森県弘前市の居酒屋「土紋」。いがめんち、にしんの切り込み、たらたまなど津軽の郷土料理と、弘前の銘酒「豊盃」全種類が揃う。年配ご夫婦が営む27席の温かい店。",
  keywords: [
    "土紋",
    "弘前",
    "居酒屋",
    "津軽郷土料理",
    "豊盃",
    "いがめんち",
    "地酒",
    "青森",
  ],
  openGraph: {
    title: "土紋 | 弘前の津軽郷土料理と地酒「豊盃」の店",
    description:
      "いがめんち、にしんの切り込み、たらたまなど津軽の郷土料理と、弘前の銘酒「豊盃」全種類が揃う居酒屋。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Kaisei+Opti:wght@400;700&family=Zen+Maru+Gothic:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "土紋",
              description:
                "津軽郷土料理と地酒「豊盃」の店。いがめんち、にしんの切り込み、たらたまなど。",
              address: {
                "@type": "PostalAddress",
                streetAddress: "大字代官町99",
                addressLocality: "弘前市",
                addressRegion: "青森県",
                postalCode: "036-8196",
                addressCountry: "JP",
              },
              telephone: "0172-36-3059",
              servesCuisine: "津軽郷土料理",
              priceRange: "¥4,000〜¥6,000",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "17:30",
                closes: "23:00",
              },
              paymentAccepted: "Cash",
              url: "https://hp-domon.vercel.app",
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.603975,
                longitude: 140.479528,
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
