import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Parkcity Mall & Anantam Homes, Sirsa",
  description:
    "Spaces That Inspire. Experiences That Last. Explore Parkcity Mall and Anantam Homes, Sirsa.",
  icons: {
    icon: [
      { url: "/images/logo.png?v=2", type: "image/png" },
    ],
    shortcut: "/images/logo.png?v=2",
    apple: "/images/logo.png?v=2",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=Poppins:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ashar-light text-ashar-dark font-sans selection:bg-ashar-gold selection:text-white">
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
