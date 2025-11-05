import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Skill Assessment Manager",
  description: "Organize and categorize student skill data for targeted recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
