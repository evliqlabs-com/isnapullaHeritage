import type { Metadata, Viewport } from "next";
import { Lora, Plus_Jakarta_Sans, Inter } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import "./globals.css";
import { CatalogProvider } from "@/context/CatalogContext";
import { OrderProvider } from "@/context/OrderContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import OrderDrawer from "@/components/OrderDrawer";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppButton from "@/components/WhatsAppButton";
import InitialPageLoader from "@/components/InitialPageLoader";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-ui",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Isnapulla Heritage Family Restaurant | Good Food. Great Times.",
  description:
    "Discover delectable cuisine and unforgettable moments at Isnapulla Heritage Family Restaurant — Signature Heritage Sawan, Kottu, Nasi Goreng, Devilled Specials & Event Catering.",
  openGraph: {
    title: "Isnapulla Heritage Family Restaurant",
    description: "Good Food. Great Times. A place where tradition meets taste.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakarta.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="antialiased bg-white text-[#2C2F24] selection:bg-[#AD343E] selection:text-white">
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <CatalogProvider>
            <OrderProvider>
              <InitialPageLoader />
              <ScrollProgress />
              <Header />
              <div className="min-h-screen min-w-0">{children}</div>
              <Footer />
              <MobileBottomBar />
              <OrderDrawer />
              <WhatsAppButton />
            </OrderProvider>
          </CatalogProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
