import Link from "next/link";
import { articles, categories } from "@/lib/articles";

export const metadata = {
  title: "Categorias — Historia Wiki",
  description: "Explore artigos de história por período e categoria.",
};

const categoryStyles: Record<string, { bg: string; border: string; badge: string; icon: string }> = {
  ancient: {
    bg: "bg-amber-50 hover:bg-amber-100",
    border: "border-amber-200 hover:border-amber-400",
    badge: "bg-amber-100 text-amber-800",
    icon: "🏛️",
  },
  medieval: {
    bg: "bg-green-50 hover:bg-green-100",
    border: "border-green-200 hover:border-green-400",
    badge: "bg-green-100 text-green-800",
    icon: "⚔️",
  },
  modern: {
    bg: "bg-blue-50 hover:bg-blue-100",
    border: "border-blue-200 hover:border-blue-400",
    badge: "bg-blue-100 text-blue-800",
    icon: "🌍",
  },
  contemporary: {
    bg: "bg-red-50 hover:bg-red-100",
    border: "border-red-200 hover:border-red-400",
    badge: "bg-red-100 text-red-800",
    icon: "📰",
  },
  civilizations: {
    bg: "bg-purple-50 hover:bg-purple-100",
    border: "border-purple-200 hover:border-purple-400",
    badge: "bg-purple-100 text-purple-800",
    icon: "🗺️",
  },
};

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-amber-700">
          Início
        </Link>
        <span className="mx-2">›</span>
        <span className="text-gray-900">Categorias</span>
      </nav>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Explorar por período histórico</h1>
        <p className="text-gray-500">
          Explore {articles.length} artigos organizados em {categories.length} períodos históricos.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {categories.map((cat) => {
          const catArticles = articles.filter((a) => a.category === cat.slug);
          const style = categoryStyles[cat.slug];

          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className={`rounded-xl border-2 p-6 transition-all ${style.bg} ${style.border} group`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{style.icon}</span>
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                    {cat.name}
                  </h2>
                </div>
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${style.badge}`}>
                  {catArticles.length} artigos
                </span>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-4">{cat.description}</p>

              <div className="space-y-1">
                {catArticles.slice(0, 3).map((article) => (
                  <div key={article.slug} className="flex items-center gap-2 text-sm">
                    <span className="text-gray-400">›</span>
                    <span className="text-gray-700 group-hover:text-gray-900">{article.title}</span>
                  </div>
                ))}
                {catArticles.length > 3 && (
                  <div className="text-sm text-amber-700 font-medium mt-2">
                    +{catArticles.length - 3} artigos adicionais →
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Timeline Overview */}
      <section className="bg-white rounded-xl border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Linha do tempo histórica</h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-amber-200" />
          <div className="space-y-6">
            {[
              { period: "3100 BC – 476 AD", label: "Ancient History", color: "bg-amber-500", slug: "ancient" },
              { period: "476 AD – 1500 AD", label: "Medieval History", color: "bg-green-500", slug: "medieval" },
              { period: "1500 AD – 1900 AD", label: "Modern History", color: "bg-blue-500", slug: "modern" },
              { period: "1900 AD – Present", label: "Contemporary History", color: "bg-red-500", slug: "contemporary" },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`/categories/${item.slug}`}
                className="flex items-center gap-4 pl-10 relative group"
              >
                <div
                  className={`absolute left-2.5 w-3 h-3 rounded-full ${item.color} border-2 border-white shadow`}
                />
                <div className="flex-1 bg-gray-50 rounded-lg p-3 hover:bg-amber-50 transition-colors border border-gray-100 hover:border-amber-200">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900 group-hover:text-amber-700 transition-colors">
                      {item.label}
                    </span>
                    <span className="text-sm text-gray-500">{item.period}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
