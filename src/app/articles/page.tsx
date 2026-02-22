import Link from "next/link";
import { articles, categories } from "@/lib/articles";
import Search from "@/components/Search";
import { Suspense } from "react";

const categoryColors: Record<string, string> = {
  ancient: "bg-amber-100 text-amber-800 border-amber-200",
  medieval: "bg-green-100 text-green-800 border-green-200",
  modern: "bg-blue-100 text-blue-800 border-blue-200",
  contemporary: "bg-red-100 text-red-800 border-red-200",
  civilizations: "bg-purple-100 text-purple-800 border-purple-200",
};

const categoryDotColors: Record<string, string> = {
  ancient: "bg-amber-500",
  medieval: "bg-green-500",
  modern: "bg-blue-500",
  contemporary: "bg-red-500",
  civilizations: "bg-purple-500",
};

export const metadata = {
  title: "Todos os Artigos — História Wiki",
  description: "Explore todos os artigos de história na História Wiki.",
};

interface ArticlesPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const { q: query } = await searchParams;
  
  const filteredArticles = query 
    ? articles.filter(article => 
        article.title.toLowerCase().includes(query.toLowerCase()) || 
        article.summary.toLowerCase().includes(query.toLowerCase()) ||
        article.content.toLowerCase().includes(query.toLowerCase())
      )
    : articles;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-amber-700">
          Início
        </Link>
        <span className="mx-2">›</span>
        <span className="text-gray-900">Todos os Artigos</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {query ? `Resultados para "${query}"` : "Todos os Artigos"}
          </h1>
          <p className="text-gray-500 mt-1">
            {filteredArticles.length} {filteredArticles.length === 1 ? "artigo encontrado" : "artigos encontrados"}
          </p>
        </div>
        <div className="w-full md:w-80">
          <Suspense fallback={<div className="h-10 bg-gray-100 animate-pulse rounded-md"></div>}>
            <Search />
          </Suspense>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filter */}
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-4">
            <h3 className="font-bold text-gray-900 mb-4">Filtrar por período</h3>
            <div className="space-y-2">
              <Link
                href="/articles"
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                  !query ? "bg-amber-50 text-amber-900 font-medium" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span>Todos os períodos</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                  {articles.length}
                </span>
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center">
                    <span className={`w-2 h-2 rounded-full mr-3 ${categoryDotColors[cat.slug] || "bg-gray-400"}`}></span>
                    <span>{cat.name}</span>
                  </div>
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                    {articles.filter((a) => a.category === cat.slug).length}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        {/* Articles Grid */}
        <div className="lg:col-span-3">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${
                          categoryColors[article.category] || "bg-gray-100 text-gray-800 border-gray-200"
                        }`}
                      >
                        {categories.find((c) => c.slug === article.category)?.name}
                      </span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-xs text-gray-500">{article.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-700 transition-colors mb-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">{article.summary}</p>
                    <div className="flex items-center text-amber-700 text-sm font-medium">
                      Ler artigo completo
                      <svg
                        className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Nenhum artigo encontrado</h3>
              <p className="text-gray-500 mb-6">Não encontramos nenhum artigo correspondente à sua pesquisa &quot;{query}&quot;.</p>
              <Link 
                href="/articles"
                className="inline-flex items-center px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors"
              >
                Ver todos os artigos
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
