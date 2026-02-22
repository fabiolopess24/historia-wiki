import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Historia Wiki — The History Encyclopedia",
  description:
    "Explore the rich tapestry of human history. From ancient civilizations to modern events, discover the stories that shaped our world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        {/* Top Banner */}
        <div className="bg-amber-700 text-amber-50 text-center text-xs py-1 px-4">
          📜 Historia Wiki — A free, open encyclopedia of world history
        </div>

        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center text-white font-bold text-lg group-hover:bg-amber-800 transition-colors">
                  H
                </div>
                <div>
                  <span className="text-xl font-bold text-gray-900">Historia</span>
                  <span className="text-xl font-light text-amber-700"> Wiki</span>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="hidden md:flex items-center gap-6">
                <Link
                  href="/"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/articles"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  All Articles
                </Link>
                <Link
                  href="/categories"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Categories
                </Link>
                <Link
                  href="/timeline"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Timeline
                </Link>
              </nav>

              {/* Mobile menu hint */}
              <div className="md:hidden text-gray-500 text-sm">
                <Link href="/articles" className="hover:text-amber-700">
                  Articles
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                    H
                  </div>
                  <span className="text-white font-bold text-lg">Historia Wiki</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  A free encyclopedia dedicated to exploring the rich tapestry of human history,
                  from ancient civilizations to the modern era.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">Explore</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/articles" className="hover:text-amber-400 transition-colors">
                      All Articles
                    </Link>
                  </li>
                  <li>
                    <Link href="/categories" className="hover:text-amber-400 transition-colors">
                      Categories
                    </Link>
                  </li>
                  <li>
                    <Link href="/timeline" className="hover:text-amber-400 transition-colors">
                      Historical Timeline
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">Periods</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      href="/categories/ancient"
                      className="hover:text-amber-400 transition-colors"
                    >
                      Ancient History
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/medieval"
                      className="hover:text-amber-400 transition-colors"
                    >
                      Medieval History
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/modern"
                      className="hover:text-amber-400 transition-colors"
                    >
                      Modern History
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/contemporary"
                      className="hover:text-amber-400 transition-colors"
                    >
                      Contemporary History
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
              <p>© {new Date().getFullYear()} Historia Wiki. Content is available under open license.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
