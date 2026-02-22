import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, categories, getArticleBySlug, getArticlesByCategory } from "@/lib/articles";

const categoryColors: Record<string, string> = {
  ancient: "bg-amber-100 text-amber-800 border-amber-200",
  medieval: "bg-green-100 text-green-800 border-green-200",
  modern: "bg-blue-100 text-blue-800 border-blue-200",
  contemporary: "bg-red-100 text-red-800 border-red-200",
  civilizations: "bg-purple-100 text-purple-800 border-purple-200",
};

const categoryBorderColors: Record<string, string> = {
  ancient: "border-amber-500 bg-amber-50",
  medieval: "border-green-500 bg-green-50",
  modern: "border-blue-500 bg-blue-50",
  contemporary: "border-red-500 bg-red-50",
  civilizations: "border-purple-500 bg-purple-50",
};

// Parse markdown-like content into sections for table of contents
function extractHeadings(content: string): { id: string; title: string; level: number }[] {
  const lines = content.split("\n");
  const headings: { id: string; title: string; level: number }[] = [];
  for (const line of lines) {
    const match = line.match(/^(#{2,3})\s+(.+)/);
    if (match) {
      const level = match[1].length;
      const title = match[2];
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      headings.push({ id, title, level });
    }
  }
  return headings;
}

// Simple markdown renderer
function renderContent(content: string): string {
  return content
    .split("\n")
    .map((line) => {
      // H2
      if (line.startsWith("## ")) {
        const title = line.slice(3);
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return `<h2 id="${id}" class="text-2xl font-bold text-gray-900 mt-10 mb-4 pb-2 border-b border-gray-200">${title}</h2>`;
      }
      // H3
      if (line.startsWith("### ")) {
        const title = line.slice(4);
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return `<h3 id="${id}" class="text-xl font-bold text-gray-800 mt-6 mb-3">${title}</h3>`;
      }
      // Bold
      line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      // Italic
      line = line.replace(/\*(.+?)\*/g, "<em>$1</em>");
      // Bullet list
      if (line.startsWith("- ")) {
        return `<li class="ml-4 text-gray-700 leading-relaxed">${line.slice(2)}</li>`;
      }
      // Numbered list
      if (/^\d+\.\s/.test(line)) {
        return `<li class="ml-4 text-gray-700 leading-relaxed list-decimal">${line.replace(/^\d+\.\s/, "")}</li>`;
      }
      // Empty line
      if (line.trim() === "") return "";
      // Paragraph
      return `<p class="text-gray-700 leading-relaxed mb-4">${line}</p>`;
    })
    .join("\n");
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Not Found" };
  return {
    title: `${article.title} — Historia Wiki`,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const category = categories.find((c) => c.slug === article.category);
  const relatedArticles = getArticlesByCategory(article.category)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const headings = extractHeadings(article.content);
  const renderedContent = renderContent(article.content);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-amber-700">
          Início
        </Link>
        <span className="mx-2">›</span>
        <Link href="/articles" className="hover:text-amber-700">
          Artigos
        </Link>
        <span className="mx-2">›</span>
        {category && (
          <>
            <Link href={`/categories/${category.slug}`} className="hover:text-amber-700">
              {category.name}
            </Link>
            <span className="mx-2">›</span>
          </>
        )}
        <span className="text-gray-900">{article.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Main Article */}
        <article className="lg:col-span-3">
          {/* Article Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[article.category]}`}
              >
                {category?.name}
              </span>
              <span className="text-sm text-gray-500">{article.period}</span>
              <span className="text-gray-300">•</span>
              <span className="text-sm text-gray-500">{article.readTime} min de leitura</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-amber-400 pl-4 bg-amber-50 py-3 pr-4 rounded-r-lg">
              {article.summary}
            </p>
          </header>

          {/* Info Box (Wikipedia-style) */}
          <div
            className={`float-right ml-6 mb-6 w-64 border-2 rounded-lg p-4 text-sm ${categoryBorderColors[article.category]}`}
          >
            <div className="font-bold text-gray-900 text-base mb-3 border-b border-gray-200 pb-2">
              Fatos rápidos
            </div>
            <table className="w-full text-xs">
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-1.5 font-semibold text-gray-600 pr-2">Período</td>
                  <td className="py-1.5 text-gray-800">{article.period}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-1.5 font-semibold text-gray-600 pr-2">Categoria</td>
                  <td className="py-1.5 text-gray-800">{category?.name}</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-semibold text-gray-600 pr-2 align-top">Tópicos</td>
                  <td className="py-1.5">
                    <div className="flex flex-wrap gap-1">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-white border border-gray-200 text-gray-600 px-1.5 py-0.5 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Article Content */}
          <div
            className="prose-content text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: renderedContent }}
          />

          <div className="clear-both" />

          {/* Tags */}
          <div className="mt-10 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-gray-600">Tópicos:</span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full hover:bg-amber-100 hover:text-amber-800 cursor-pointer transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Artigos relacionados</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/articles/${related.slug}`}
                    className="bg-gray-50 rounded-lg border border-gray-200 p-4 hover:border-amber-300 hover:bg-amber-50 transition-all group"
                  >
                    <h4 className="text-sm font-semibold text-gray-900 group-hover:text-amber-700 transition-colors mb-1">
                      {related.title}
                    </h4>
                    <p className="text-xs text-gray-500">{related.period}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          {/* Table of Contents */}
          {headings.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-4">
              <h3 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">
                Conteúdo
              </h3>
              <ol className="space-y-1">
                {headings.map((heading, i) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className={`text-sm text-blue-600 hover:text-amber-700 hover:underline transition-colors block ${
                        heading.level === 3 ? "pl-4" : ""
                      }`}
                    >
                      {i + 1}. {heading.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* All Articles in Category */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">
              Mais em {category?.name}
            </h3>
            <div className="space-y-2">
              {getArticlesByCategory(article.category).map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className={`block text-sm py-1 transition-colors ${
                    a.slug === article.slug
                      ? "text-amber-700 font-semibold"
                      : "text-blue-600 hover:text-amber-700 hover:underline"
                  }`}
                >
                  {a.slug === article.slug ? "▶ " : ""}
                  {a.title}
                </Link>
              ))}
            </div>
            <Link
              href={`/categories/${article.category}`}
              className="block mt-3 text-xs text-amber-700 hover:text-amber-800 font-medium"
            >
              Ver todos em {category?.name} →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
