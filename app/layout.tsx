import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Pocket Character",
  description: "Unofficial character generator for Brightknife by Ty McQuillan (Dagger Press — daggerpress.itch.io)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
