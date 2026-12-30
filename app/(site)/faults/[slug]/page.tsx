import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { articleMetadata, articlesIn, getArticle } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articlesIn("faults").map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle("faults", (await params).slug);
  return article ? articleMetadata(article) : {};
}

export default async function Page({ params }: Props) {
  const article = getArticle("faults", (await params).slug);
  if (!article) notFound();
  return <ArticlePage article={article} />;
}
