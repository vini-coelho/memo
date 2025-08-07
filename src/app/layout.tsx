import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { AuthContextProvider } from "@/contexts/auth";
import { GlobalContextProvider } from "@/contexts/global";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Memo",
  description: "A Flashcard app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthContextProvider>
      <GlobalContextProvider>
        <html lang="en">
          <body className={`${roboto.variable} antialiased`}>{children}</body>
        </html>
      </GlobalContextProvider>
    </AuthContextProvider>
  );
}
