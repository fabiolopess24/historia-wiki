import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Historia Wiki — A Enciclopédia de História",
  description:
    "Explore a rica tapeçaria da história humana. Das civilizações antigas aos eventos modernos, descubra as histórias que moldaram o nosso mundo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        {/* Top Banner */}
        <div className="bg-amber-700 text-amber-50 text-center text-xs py-1 px-4">
          📜 Historia Wiki — Uma enciclopédia aberta e gratuita de história mundial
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
                  Início
                </Link>
                <Link
                  href="/articles"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Todos os Artigos
                </Link>
                <Link
                  href="/categories"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Categorias
                </Link>
                <Link
                  href="/timeline"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Cronologia
                </Link>
              </nav>

              {/* Mobile menu hint */}
              <div className="md:hidden text-gray-500 text-sm">
                <Link href="/articles" className="hover:text-amber-700">
                  Artigos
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
                  Uma enciclopédia gratuita dedicada a explorar a rica tapeçaria da história humana,
                  das civilizações antigas à era moderna.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">Explorar</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/articles" className="hover:text-amber-400 transition-colors">
                      Todos os Artigos
                    </Link>
                  </li>
                  <li>
                    <Link href="/categories" className="hover:text-amber-400 transition-colors">
                      Categorias
                    </Link>
                  </li>
                  <li>
                    <Link href="/timeline" className="hover:text-amber-400 transition-colors">
                      Linha do Tempo Histórica
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-4">Períodos</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      href="/categories/ancient"
                      className="hover:text-amber-400 transition-colors"
                    >
                      História Antiga
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/medieval"
                      className="hover:text-amber-400 transition-colors"
                    >
                      História Medieval
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/modern"
                      className="hover:text-amber-400 transition-colors"
                    >
                      História Moderna
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/contemporary"
                      className="hover:text-amber-400 transition-colors"
                    >
                      História Contemporânea
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
              <p>© {new Date().getFullYear()} Historia Wiki. Conteúdo disponível sob licença aberta.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
