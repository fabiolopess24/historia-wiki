import Link from "next/link";
import { articles } from "@/lib/articles";

export const metadata = {
  title: "Linha do Tempo Histórica — História Wiki",
  description: "Explore a história cronologicamente, da Antiguidade ao presente.",
};

const categoryColors: Record<string, { dot: string; badge: string; label: string }> = {
  ancient: { dot: "bg-amber-500", badge: "bg-amber-100 text-amber-800 border-amber-200", label: "Antiguidade" },
  medieval: { dot: "bg-green-500", badge: "bg-green-100 text-green-800 border-green-200", label: "Medieval" },
  modern: { dot: "bg-blue-500", badge: "bg-blue-100 text-blue-800 border-blue-200", label: "Moderna" },
  contemporary: { dot: "bg-red-500", badge: "bg-red-100 text-red-800 border-red-200", label: "Contemporânea" },
  civilizations: { dot: "bg-purple-500", badge: "bg-purple-100 text-purple-800 border-purple-200", label: "Civilizações" },
};

// Sort articles by approximate start year
function getStartYear(period: string): number {
  const match = period.match(/-?(\d+)\s*(BC|AD)?/i);
  if (!match) return 0;
  const year = parseInt(match[1]);
  const era = match[2]?.toUpperCase();
  return era === "BC" ? -year : year;
}

const sortedArticles = [...articles].sort(
  (a, b) => getStartYear(a.period) - getStartYear(b.period)
);

export default function TimelinePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-amber-700">
          Início
        </Link>
        <span className="mx-2">›</span>
        <span className="text-gray-900">Linha do tempo</span>
      </nav>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Linha do Tempo Histórica</h1>
        <p className="text-gray-500">
          Explore a história de forma cronológica — das primeiras civilizações até à era moderna.
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-10">
        {Object.entries(categoryColors).map(([key, val]) => (
          <Link
            key={key}
            href={`/categories/${key}`}
            className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border ${val.badge} hover:opacity-80 transition-opacity`}
          >
            <div className={`w-2 h-2 rounded-full ${val.dot}`} />
            {val.label}
          </Link>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

        <div className="space-y-6">
          {sortedArticles.map((article, index) => {
            const color = categoryColors[article.category];
            return (
              <div key={article.slug} className="relative flex gap-6 pl-14">
                {/* Dot */}
                <div
                  className={`absolute left-4 top-4 w-4 h-4 rounded-full ${color.dot} border-2 border-white shadow-md z-10`}
                />

                {/* Card */}
                <Link
                  href={`/articles/${article.slug}`}
                  className="flex-1 bg-white rounded-xl border border-gray-200 p-5 hover:border-amber-300 hover:shadow-md transition-all group"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full border ${color.badge}`}
                    >
                      {article.period}
                    </span>
                    <span className="text-xs text-gray-400">{article.readTime} min read</span>
                  </div>

                  <h2 className="text-base font-bold text-gray-900 group-hover:text-amber-700 transition-colors mb-1">
                    {article.title}
                  </h2>

                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-3">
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
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <p className="text-gray-500 mb-4">Want to explore more?</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/articles"
            className="bg-amber-700 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-amber-800 transition-colors text-sm"
          >
            Todos os artigos
          </Link>
          <Link
            href="/categories"
            className="border border-amber-300 text-amber-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-amber-50 transition-colors text-sm"
          >
            Explorar categorias
          </Link>
        </div>
      </div>
    </div>
  );
}
