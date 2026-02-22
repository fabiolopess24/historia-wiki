import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug, getArticlesByCategory } from "@/lib/articles";

const categoryStyles: Record<string, { headerBg: string; badge: string; cardBorder: string }> = {
  ancient: {
    headerBg: "from-amber-900 to-amber-700",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    cardBorder: "border-amber-300 hover:border-amber-500",
  },
  medieval: {
    headerBg: "from-green-900 to-green-700",
    badge: "bg-green-100 text-green-800 border-green-200",
    cardBorder: "border-green-300 hover:border-green-500",
  },
  modern: {
    headerBg: "from-blue-900 to-blue-700",
    badge: "bg-blue-100 text-blue-800 border-blue-200",
    cardBorder: "border-blue-300 hover:border-blue-500",
  },
  contemporary: {
    headerBg: "from-red-900 to-red-700",
    badge: "bg-red-100 text-red-800 border-red-200",
    cardBorder: "border-red-300 hover:border-red-500",
  },
  civilizations: {
    headerBg: "from-purple-900 to-purple-700",
    badge: "bg-purple-100 text-purple-800 border-purple-200",
    cardBorder: "border-purple-300 hover:border-purple-500",
  },
};

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Not Found" };
  return {
    title: `${category.name} — Historia Wiki`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryArticles = getArticlesByCategory(slug);
  const style = categoryStyles[slug] || categoryStyles.ancient;

  return (
    <div>
      {/* Category Header */}
      <div className={`bg-gradient-to-br ${style.headerBg} text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Início
            </Link>
            <span className="mx-2">›</span>
            <Link href="/categories" className="hover:text-white transition-colors">
              Categorias
            </Link>
            <span className="mx-2">›</span>
            <span className="text-white">{category.name}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3">{category.name}</h1>
          <p className="text-white/80 text-lg max-w-2xl leading-relaxed">{category.description}</p>
          <div className="mt-4 text-white/60 text-sm">
            {categoryArticles.length} artigo{categoryArticles.length !== 1 ? "s" : ""} nesta categoria
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Articles */}
          <div className="lg:col-span-3">
            {categoryArticles.length === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <p className="text-lg">Ainda não há artigos nesta categoria.</p>
                <Link href="/articles" className="text-amber-700 hover:underline mt-2 block">
                  Ver todos os artigos
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {categoryArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/articles/${article.slug}`}
                    className={`bg-white rounded-xl border-2 p-5 hover:shadow-md transition-all group ${style.cardBorder}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded-full border ${style.badge}`}
                      >
                        {article.period}
                      </span>
                       <span className="text-xs text-gray-400">{article.readTime} min de leitura</span>
                    </div>

                    <h2 className="text-base font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors leading-snug">
                      {article.title}
                    </h2>

                     <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-3">
                       {article.summary}
                     </p>

                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Other Categories */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                Outros períodos
              </h3>
              <div className="space-y-2">
                {categories
                  .filter((c) => c.slug !== slug)
                  .map((cat) => {
                    const count = getArticlesByCategory(cat.slug).length;
                    return (
                      <Link
                        key={cat.slug}
                        href={`/categories/${cat.slug}`}
                        className="flex items-center justify-between py-1.5 group"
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
            </div>

            {/* All Articles Link */}
            <Link
              href="/articles"
              className="block bg-amber-50 border border-amber-200 rounded-xl p-4 text-center hover:bg-amber-100 transition-colors"
            >
              <span className="text-amber-800 font-semibold text-sm">Ver todos os artigos →</span>
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
