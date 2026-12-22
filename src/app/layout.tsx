import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sokaktandahaguzelyarinlara.com"),
  title: {
    default: "Sokaktan Daha Güzel Yarınlara | Etimesgut Belediyesi",
    template: "%s | Sokaktan Daha Güzel Yarınlara",
  },
  description: site.description,
  keywords: [
    "sokaktan daha güzel yarınlara",
    "etimesgut belediyesi",
    "ankara kalkınma ajansı",
    "sosyal kalkınma projesi",
    "eğitim tırı",
  ],
  openGraph: {
    title: "Sokaktan Daha Güzel Yarınlara",
    description: site.description,
    locale: "tr_TR",
    type: "website",
    images: ["/images/IMG_0367.JPG"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={manrope.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
