import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dmytro Drozdov — Performance Review FY2026",
  description: "Annual performance review presentation for Dmytro Drozdov, Chapter Lead of Software Engineers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="noise antialiased">{children}</body>
    </html>
  );
}
