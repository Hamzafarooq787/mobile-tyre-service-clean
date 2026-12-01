import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-GB">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
var tag = document.createElement('script');
tag.async = true;
tag.fetchPriority = 'low';
tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5V3XFN2S';
document.head.appendChild(tag);` }} />
      </Head>
      <body>
        <noscript><iframe title="Google Tag Manager" src="https://www.googletagmanager.com/ns.html?id=GTM-5V3XFN2S" height="0" width="0" style={{display:"none",visibility:"hidden"}} /></noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
