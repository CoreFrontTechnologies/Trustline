import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mailwright.online/sites/trustline";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Trustline — Communications that stay with the facts",
    template: "%s | Trustline",
  },
  description:
    "Trustline helps organizations understand how they are described publicly, prepare what their spokespersons can responsibly say, and maintain consistency across future communications.",
  keywords: [
    "strategic communications",
    "reputation practice",
    "message consistency",
    "spokesperson preparation",
    "media relations",
    "corporate communications",
    "issue management",
    "review response frameworks",
  ],
  authors: [{ name: "Trustline" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Trustline",
    title: "Trustline — Communications that stay with the facts",
    description:
      "Reputation, PR, and communications practice grounded in supportable facts, clear ownership, and consistent messages.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trustline — Communications that stay with the facts",
    description:
      "Reputation, PR, and communications practice grounded in supportable facts, clear ownership, and consistent messages.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen flex flex-col text-ink antialiased" style={{ backgroundColor: '#fbf8f3', backgroundImage: 'linear-gradient(to right, rgba(175,155,135,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(175,155,135,0.12) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
        <Header />
        <main className="flex-1 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
