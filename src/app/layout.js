import Script from "next/script";
import "../styles/style.css";
import "../styles/responsive.css";
import { getHeaderData,getFooterData,getMenuById } from "../lib/api";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

export default async function RootLayout({ children }) {
  const headerData = await getHeaderData();
  const footerData = await getFooterData();
  const companyMenu = await getMenuById(2);
  const industryMenu = await getMenuById(3);
  const servicesMenu = await getMenuById(4);
  const termsMenu = await getMenuById(5);

  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&display=swap"
          rel="stylesheet"
        />
        <Script
          src="/js/jquery.min.js"
          strategy="beforeInteractive"
        />

        <Script
          src="/js/gsap.min.js"
          strategy="afterInteractive"
        />

        {/* <Script
          src="/js/swiper.min.js"
          strategy="afterInteractive"
        /> */}

        <Script
          src="/js/custom.js"
          strategy="afterInteractive"
        />
      </head>
      <body>
        <Header data={headerData} />
        {children}
        <Footer
          data={{
            ...footerData,
            companyMenu,
            industryMenu,
            servicesMenu,
            termsMenu,
          }}
        />
      </body>
    </html>
  );
}
