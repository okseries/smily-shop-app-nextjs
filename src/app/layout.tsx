import type { Metadata } from "next";
import { inter } from "@/config/fonts";

import "./globals.css";
import { Providers, AuthProvider } from "@/components";

export const metadata: Metadata = {
  title: {
    template: "%s - Smily Shop | Tienda",
    default: "Home - Smily Shop | Tienda",
  },
  description: "Una tienda virtual de productos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <AuthProvider>
            {children}
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
