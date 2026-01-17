import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Branding Questionnaire | ComCreate",
  description: "Help us understand your brand vision. Complete this questionnaire so we can create a brand identity that truly represents you.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ComCreate",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
