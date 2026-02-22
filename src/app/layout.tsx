import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Search from "@/components/Search";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "História Wiki — A Enciclopédia de História",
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
          📜 História Wiki — Uma enciclopédia aberta e gratuita de história mundial
        </div>

        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 gap-4">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-3 group shrink-0">
                <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center text-white font-bold text-lg group-hover:bg-amber-800 transition-colors">
                  H
                </div>
                <div className="hidden sm:block">
                  <span className="text-xl font-bold text-gray-900">Historia</span>
                  <span className="text-xl font-light text-amber-700"> Wiki</span>
                </div>
              </Link>

              {/* Search Bar - Global */}
              <div className="flex-1 max-w-md hidden sm:block">
                <Suspense fallback={<div className="h-9 bg-gray-100 animate-pulse rounded-md"></div>}>
                  <Search />
                </Suspense>
              </div>

              {/* Navigation */}
              <nav className="flex items-center gap-4 md:gap-6">
                <Link
                  href="/"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors hidden md:block"
                >
                  Início
                </Link>
                <Link
                  href="/articles"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Artigos
                </Link>
                <Link
                  href="/categories"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
                >
                  Categorias
                </Link>
                <Link
                  href="/timeline"
                  className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors hidden sm:block"
                >
                  Linha do Tempo
                </Link>
              </nav>
            </div>
            
            {/* Mobile Search Bar */}
            <div className="pb-3 sm:hidden">
              <Suspense fallback={<div className="h-9 bg-gray-100 animate-pulse rounded-md"></div>}>
                <Search />
              </Suspense>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    H
                  </div>
                  <span className="text-lg font-bold text-gray-900">
                    Historia<span className="font-light text-amber-700"> Wiki</span>
                  </span>
                </div>
                <p className="text-gray-500 text-sm max-w-xs">
                  Dedicada a tornar o conhecimento histórico acessível a todos. Explore o passado para compreender o presente.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Explorar</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <Link href="/articles" className="hover:text-amber-700">
                      Todos os Artigos
                    </Link>
                  </li>
                  <li>
                    <Link href="/categories" className="hover:text-amber-700">
                      Categorias
                    </Link>
                  </li>
                  <li>
                    <Link href="/timeline" className="hover:text-amber-700">
                      Linha do Tempo
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Sobre</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>
                    <Link href="#" className="hover:text-amber-700">
                      Sobre Nós
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-amber-700">
                      Contribuir
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-amber-700">
                      Privacidade
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-100 mt-12 pt-8 text-center text-sm text-gray-400">
              © {new Date().getFullYear()} História Wiki. Todo o conteúdo está disponível sob a licença CC BY-SA 3.0.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
