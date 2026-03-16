"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased transition-colors duration-300`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false} // Disable system to force the toggle to work manually
        >
          <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}