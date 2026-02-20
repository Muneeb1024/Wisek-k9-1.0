import "./globals.css";
import TopBar from "../components/common-components/TopBar";
import Header from "../components/common-components/Header";
import Footer from "../components/common-components/Footer";

export const metadata = {
  title: "Security Service | Certified SIA Security Licence Guards",
  title: "Wise-K9 Security Services | Certified SIA Licensed Guards",
  description:
    "Security service with SIA security licence certified guards and security guard services. 24/7 patrols, rapid incident response.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon1/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon1/favicon.svg" />
        <link rel="shortcut icon" href="/favicon1/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon1/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="Wise-k9" />
        <link rel="manifest" href="/favicon1/site.webmanifest" />
        {/* 
      <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="shortcut icon" href="/favicon.ico" />
      <link rel="manifest" href="/site.webmanifest" /> */}

        {/* Google Fonts */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Inter:wght@400;600&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome (used in original markup) */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
        {/* <script
          src="https://cdn.commoninja.com/sdk/latest/commonninja.js"
          defer
          async
        /> */}
      </head>
      <body>
        <TopBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
