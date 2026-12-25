import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { DESCRIPTION, SITE_URL, TITLE } from "@/lib/site";
import { VisitorProvider } from "@/context/useTrackVisitor";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ">
      <body className="antialiased">
        <VisitorProvider>
          {children}
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-FB8XDTZV17"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FB8XDTZV17');
          `}
          </Script>
        </VisitorProvider>
      </body>
    </html>
  );
}
