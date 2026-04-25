import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import { CalEmbedProvider } from "@/components/cal-embed-provider";
import { LanguageProvider } from "@/components/language-provider";
import { siteUrl } from "@/lib/config";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const seoTitle = "Noa Beauty | טיפולי פנים וגבות";
const seoDescription =
  "קליניקת יופי פרטית לטיפולי פנים, גבות וריסים בהתאמה אישית, באווירה רגועה ומקצועית ועם דגש על תוצאה טבעית ומטופחת.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seoTitle,
  description: seoDescription,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    siteName: "Noa Beauty",
    locale: "he_IL",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Noa Beauty",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <CalEmbedProvider>{children}</CalEmbedProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
