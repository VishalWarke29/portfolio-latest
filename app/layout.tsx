import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/figtree/index.css";
import "./globals.css";
import { site } from "@/data/site";
import { turn } from "@/data/turn";
export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"), title: { default: `${site.name}, AI/ML and full-stack engineer`, template: `%s, ${site.name}` }, description: site.line,
  openGraph: { title: site.name, description: site.line, url: site.url + "/", images: [{ url: site.url + "/card.png", width: 1200, height: 630 }], type: "website" }, twitter: { card: "summary_large_image", images: [site.url + "/card.png"] },
};
export const viewport: Viewport = { themeColor: "#f6eee0" };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: turn }} /></head><body><a href="#main" className="skip">Skip to content</a>{children}</body></html>;
}
