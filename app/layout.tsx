import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Argos Songs - Music Playlist Manager",
  description: "Manage your favorite Argos songs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="app-background text-slate-100 min-h-screen bg-slate-950">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
   