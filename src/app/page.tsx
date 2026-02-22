import Link from "next/link";
import { articles, categories, getFeaturedArticles } from "@/lib/articles";

const categoryColors: Record<string, string> = {
  ancient: "bg-amber-100 text-amber-800 border-amber-200",
  medieval: "bg-green-100 text-green-800 border-green-200",
  modern: "bg-blue-100 text-blue-800 border-blue-200",
  contemporary: "bg-red-100 text-red-800 border-red-200",
  civilizations: "bg-purple-100 text-purple-800 border-purple-200",
};

const categoryBorderColors: Record<string, string> = {
  ancient: "border-amber-500",
  medieval: "border-green-500",
  modern: "border-blue-500",
  contemporary: "border-red-500",
  civilizations: "border-purple-500",
};

export default function HomePage() {
  const featured = getFeaturedArticles(3);
  const recentArticles = articles.slice(3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-900 via-amber-800 to-amber-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              Explore a História da <span className="text-amber-300">Humanidade</span>
            </h1>
            <p className="text-lg text-amber-100 mb-8 leading-relaxed">
              Das primeiras civilizações à era moderna, a Historia Wiki é a sua enciclopédia
              gratuita de história mundial. Descubra os eventos, as pessoas e as ideias que
              moldaram o nosso mundo.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/articles"
                className="bg-white text-amber-800 px-6 py-3 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
              >
                Ver todos os artigos
              </Link>
              <Link
                href="/categories"
                className="border border-amber-300 text-amber-100 px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition-colors"
              >
                Explorar por período
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-amber-800 text-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-8 justify-center sm:justify-start text-sm">
              <div className="flex items-center gap-2">
                <span className="text-amber-300 font-bold text-lg">{articles.length}</span>
                <span>Artigos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-300 font-bold text-lg">{categories.length}</span>
                <span>Períodos históricos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-300 font-bold text-lg">5,000+</span>
                <span>Anos de história</span>
              </div>
            </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Articles */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Artigos em destaque</h2>
            <Link
              href="/articles"
              className="text-amber-700 hover:text-amber-800 text-sm font-medium"
            >
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className={`bg-white rounded-xl border-t-4 ${categoryBorderColors[article.category]} shadow-sm hover:shadow-md transition-shadow p-6 group`}
              >
                <div className="mb-3">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full border ${categoryColors[article.category]}`}
                  >
                    {article.period}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-gray-400">
                  <span>{article.readTime} min de leitura</span>
                  <span>•</span>
                  <span>{article.tags.slice(0, 2).join(", ")}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* More Articles */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Mais artigos</h2>
                <div className="space-y-4">
                {recentArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/articles/${article.slug}`}
                    className="flex gap-4 bg-white rounded-lg border border-gray-200 p-4 hover:border-amber-300 hover:shadow-sm transition-all group"
                  >
                    <div
                      className={`w-1 rounded-full flex-shrink-0 ${
                        article.category === "ancient"
                          ? "bg-amber-500"
                          : article.category === "medieval"
                          ? "bg-green-500"
                          : article.category === "modern"
                          ? "bg-blue-500"
                          : "bg-red-500"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-gray-900 group-hover:text-amber-700 transition-colors">
                          {article.title}
                        </h3>
                        <span className="text-xs text-gray-400 flex-shrink-0 mt-1">
                          {article.readTime} min
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{article.summary}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {article.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Categories */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Explorar por período</h3>
              <div className="space-y-3">
                {categories.map((cat) => {
                  const count = articles.filter((a) => a.category === cat.slug).length;
                  return (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="flex items-center justify-between group"
                    >
                      <span className="text-sm text-gray-700 group-hover:text-amber-700 transition-colors">
                        {cat.name}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                        {count}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <Link
                href="/categories"
                className="block mt-4 text-center text-sm text-amber-700 hover:text-amber-800 font-medium"
              >
                Todas as categorias →
              </Link>
            </div>

            {/* Did You Know */}
            <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
              <h3 className="font-bold text-amber-900 mb-3 text-lg">📜 Sabia que?</h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                A Grande Pirâmide de Gizé foi a estrutura mais alta do mundo durante mais de 3.800
                anos — desde a sua conclusão por volta de 2560 a.C. até à construção da Catedral de
                Lincoln, em Inglaterra, cerca de 1311 d.C.
              </p>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Tópicos populares</h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(articles.flatMap((a) => a.tags)))
                  .slice(0, 15)
                  .map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full hover:bg-amber-100 hover:text-amber-800 cursor-pointer transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
