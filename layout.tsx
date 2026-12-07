import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akoto Maxwell | The Next Chapter",
  description: "A personal introduction to Akoto Maxwell. A story, a starting point and room for what comes next.",
  openGraph: { title: "Akoto Maxwell | The Next Chapter", description: "A personal introduction to Akoto Maxwell.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
