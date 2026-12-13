import {
  Geist,
  Geist_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Dry Munch | Pure Freeze-Dried Fruits",
  description:
    "Sub-zero freeze-dried and vacuum-microwave processed single-origin fruits in Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#1A1D19] overflow-x-clip pb-16 md:pb-0">
        <CartProvider>
          {/* Topbar - Scrolls Normally */}
          <Topbar />

          {/* Navbar - Sticky on All Devices */}
          <div className="sticky top-0 z-[60] w-full">
            <Navbar />
          </div>

          {/* Main Content */}
          <main className="flex-1 w-full">{children}</main>

          {/* Footer */}
          <Footer />

          {/* Mobile Bottom Navigation (< md) */}
          <BottomNav />

          {/* Toast Notifications */}
          <ToastContainer
            position="top-center"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="light"
          />
        </CartProvider>
      </body>
    </html>
  );
}