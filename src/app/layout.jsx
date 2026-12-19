import "./globals.css";
import "leaflet/dist/leaflet.css";
import { AppProviders } from "@/components/AppProviders";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COMPANY } from "@/lib/businessData";

export const metadata = {
  title: `${COMPANY.brandName} — Railway, Industrial & Home Paints (Khandwa)`,
  description:
    "M/S H. A. RAJA (Raja Paints), Khandwa — Est. 1993. Multi-brand dealer for Asian Paints, Dulux, Berger, Shalimar, Dr. Fixit, Birla White & JK Wall Putty plus pan-India Railway & Industrial paint supply.",
  icons: {
    icon: "/assets/logo/logo-mark.png",
    apple: "/assets/logo/apple-touch-icon.png",
  },
  openGraph: {
    title: COMPANY.brandName,
    description: "Railway-Grade Industrial Coatings & 8 Top Retail Paint Brands — Khandwa, MP.",
    images: ["/assets/img/og/raja-paints-og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
