import Link from "next/link";
import { articles, categories } from "@/lib/articles";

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
  title: "Todos os Artigos — Historia Wiki",
  description: "Explore todos os artigos de história na Historia Wiki.",
};

export default function ArticlesPage() {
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

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Todos os Artigos</h1>
          <p className="text-gray-500 mt-1">{articles.length} artigos em todos os períodos históricos</p>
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
                className="flex items-center justify-between py-1.5 group"
              >
                <span className="text-sm text-amber-700 font-medium">Todos os períodos</span>
                <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                  {articles.length}
                </span>
              </Link>
              {categories.map((cat) => {
                const count = articles.filter((a) => a.category === cat.slug).length;
                return (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="flex items-center justify-between py-1.5 group"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${categoryDotColors[cat.slug]}`} />
                      <span className="text-sm text-gray-700 group-hover:text-amber-700 transition-colors">
                        {cat.name}
                      </span>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                      {count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Articles Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {articles.map((article) => {
              const category = categories.find((c) => c.slug === article.category);
              return (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="bg-white rounded-xl border border-gray-200 p-5 hover:border-amber-300 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full border ${categoryColors[article.category]}`}
                    >
                      {category?.name}
                    </span>
                   <span className="text-xs text-gray-400">{article.readTime} min de leitura</span>
                  </div>

                  <h2 className="text-base font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-3">
                    {article.summary}
                  </p>

                   <div className="flex items-center justify-between">
                     <div className="flex flex-wrap gap-1">
                       {article.tags.slice(0, 2).map((tag) => (
                         <span
                           key={tag}
                           className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded"
                         >
                           {tag}
                         </span>
                       ))}
                     </div>
                     <span className="text-xs text-gray-400">{article.period}</span>
                   </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
