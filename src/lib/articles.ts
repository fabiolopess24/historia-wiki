export type Article = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  period: string;
  date: string;
  readTime: number;
  image?: string;
  tags: string[];
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  color: string;
};

export const categories: Category[] = [
  {
    slug: "ancient",
    name: "História Antiga",
    description:
      "Civilizações e eventos desde as primeiras sociedades humanas até à queda do Império Romano do Ocidente (476 d.C.).",
    color: "amber",
  },
  {
    slug: "medieval",
    name: "História Medieval",
    description: "A Idade Média, da queda de Roma ao início do Renascimento (476–1500 d.C.).",
    color: "green",
  },
  {
    slug: "modern",
    name: "História Moderna",
    description: "Do Renascimento e da Era das Descobertas até ao século XIX.",
    color: "blue",
  },
  {
    slug: "contemporary",
    name: "História Contemporânea",
    description: "Eventos e transformações do século XX até aos dias de hoje.",
    color: "red",
  },
  {
    slug: "civilizations",
    name: "Civilizações",
    description: "Olhares aprofundados sobre as grandes civilizações que moldaram a história humana.",
    color: "purple",
  },
];

export const articles: Article[] = [];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((a) => a.category === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeaturedArticles(count = 3): Article[] {
  return articles.slice(0, count);
}
