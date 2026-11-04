import "../styles.css";
import Script from "next/script";

const description = "Ishaan Mehta is a computer engineering student building computer vision, robotics, and useful software.";

export const metadata = {
  metadataBase: new URL("https://www.ishaanmehta.dev"),
  title: "Ishaan Mehta",
  description,
  openGraph: { title: "Ishaan Mehta", description, url: "/", siteName: "Ishaan Mehta", type: "website" },
  twitter: { card: "summary_large_image", title: "Ishaan Mehta", description },
};

export const viewport = { themeColor: "#080a0f" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XT5F1M97WG" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XT5F1M97WG');`}
        </Script>
      </body>
    </html>
  );
}
