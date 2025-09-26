import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Portify | Portfolio Website",
  description: "Personal portfolio built with Next.js 15 and TailwindCSS 4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navbar */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
            <h1 className="text-2xl font-bold text-indigo-600">Portify</h1>
            <ul className="flex gap-6 text-gray-700 font-medium">
              <li><a href="/" className="hover:text-indigo-600">Home</a></li>
              <li><a href="/about" className="hover:text-indigo-600">About</a></li>
              <li><a href="/contact" className="hover:text-indigo-600">Contact</a></li>
            </ul>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4">
          © {new Date().getFullYear()} Portify. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
