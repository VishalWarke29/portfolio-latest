import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded/index.css";
import "@fontsource-variable/onest/index.css";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"),
  title: { default: `${site.name}, AI/ML and full-stack engineer`, template: `%s, ${site.name}` },
  description: site.line,
  openGraph: { title: site.name, description: site.line, url: site.url + "/", images: [{ url: site.url + "/card.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", images: [site.url + "/card.png"] },
};
export const viewport: Viewport = { themeColor: "#f0f2ff" };

export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning><a href="#main" className="skip">Skip to content</a>{children}</body></html>;
}
