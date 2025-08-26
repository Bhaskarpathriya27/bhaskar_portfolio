import LenisProvider from "@/components/LenisProvider";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { generalSans } from "./fonts";

export const metadata = {
  title: "Bhaskar Pathriya - Full Stack Developer",
  description:
    "Portfolio of Bhaskar Pathriya – Full Stack Developer skilled in React, Next.js, Node.js, and modern UI animations.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={generalSans.variable}>
      <body className="antialiased">
        <LenisProvider>
          <Header />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
