import { Children } from "react";
import Document, { Head, Html, Main, NextScript } from "next/document";
import createEmotionServer from "@emotion/server/create-instance";
import { ServerStyleSheets } from "@mui/styles";
import Script from "next/script";
import { createEmotionCache } from "../utils/createEmotionCache";

class CustomDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <Script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-H2RMD004G8"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-H2RMD004G8');
        `}
          </Script>
          <Script id="google-analytics" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-N9ZZX3XH');
        `}
          </Script>
          <Script id="organization-schema" type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "7VowsWed",
              alternateName: "7VowsWed - India's Best Wedding Planning Platform",
              url: "https://7vowswed.com/",
              logo: "",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-91098 66688",
                  contactType: "",
                  areaServed: "IN",
                  availableLanguage: ["en", "Hindi"],
                },
                {
                  "@type": "ContactPoint",
                  telephone: "+91-97138 66688",
                  contactType: "",
                  areaServed: "IN",
                  availableLanguage: "en",
                },
              ],
              sameAs: [
                "https://www.facebook.com/profile.php?id=61556390157838",
                "https://www.instagram.com/7vowswedindia?igsh=MTV1MDRyajZuY2psMA==",
                "https://www.linkedin.com/in/7-vows-wed-0a860930a",
              ],
            })}
          </Script>
          <Script
            id="tawk-to"
            strategy="afterInteractive" // Load after page is interactive
            dangerouslySetInnerHTML={{
              __html: `
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/6735fbd14304e3196ae288c6/1icldvav9';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `,
            }}
          />

          <meta
            name="google-site-verification"
            content="uPmm6MyN9bvhZd33dyqmVHWaKkTEzbxV6_f6OuAD0bE"
          />
          <link rel="icon" type="image/png" href="/7vwpng.png" />

          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />
          {/* <link
            href="https://fonts.googleapis.com/css2?family=Josefin+Sans:ital,wght@0,100..700;1,100..700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
            rel="stylesheet"
          /> */}
          <link
            href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wdth,wght@0,62.5..100,100..900;1,62.5..100,100..900&family=Noto+Serif:ital,wdth,wght@0,62.5..100,100..900;1,62.5..100,100..900&display=swap"
            rel="stylesheet"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wdth,wght@0,62.5..100,100..900;1,62.5..100,100..900&display=swap"
            rel="stylesheet"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

CustomDocument.getInitialProps = async (ctx) => {
  const sheets = new ServerStyleSheets();
  const originalRenderPage = ctx.renderPage;
  const cache = createEmotionCache();
  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) => (props) => sheets.collect(<App emotionCache={cache} {...props} />),
    });

  const initialProps = await Document.getInitialProps(ctx);
  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(" ")}`}
      key={style.key}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  return {
    ...initialProps,
    styles: [
      ...Children.toArray(initialProps.styles),
      ...emotionStyleTags,
      sheets.getStyleElement(),
    ],
  };
};

export default CustomDocument;
