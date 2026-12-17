import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteURL } from "@/lib/seo";
import "./globals.css";
import "./orchard.css";
import "./catalogue.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: {
    default: "Jadli Foods | Goodness, from the source.",
    template: "%s | Jadli Foods",
  },
  description:
    "Explore fruit pulps, concentrates, frozen IQF products, bakery ingredients and Mansa food products from Jadli Foods, India.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
