import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Available Homes",
  description: "Browse available apartments and homes for rent",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-blue-700">
              Available Homes
            </a>
            <nav className="flex gap-6 text-sm font-medium text-gray-600">
              <a href="/" className="hover:text-blue-700">
                Browse
              </a>
              <a href="#contact" className="hover:text-blue-700">
                Contact
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Available Homes. Powered
            by RentCafe.
          </div>
        </footer>
      </body>
    </html>
  );
}
