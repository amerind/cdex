import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChangeMCT",
  description: "Kumar dürtüsü için metakognitif öz-yardım akışları",
  manifest: "/manifest.json"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <main className="mx-auto min-h-screen max-w-xl space-y-4 px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
