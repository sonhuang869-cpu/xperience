import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import BottomNav from "@/components/layout/BottomNav";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Xperience - AI-Powered Gamification Platform",
  description: "Personalized experiences with AI recommendations and gamification",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-poppins bg-dark text-white">
        <Sidebar />
        <main className="flex-1 md:ml-64 pb-20 md:pb-0">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
