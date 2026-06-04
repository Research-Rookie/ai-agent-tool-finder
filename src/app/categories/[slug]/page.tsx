import { notFound } from "next/navigation";
import type { Metadata } from "next";
import catData from "@/data/categories.json";
const { categories } = catData;
import tools from "@/data/tools.json";
import type { Tool } from "@/types";
import { ToolCard } from "@/components/ToolCard";
import { generateBreadcrumbSchema } from "@/components/SEO";
import Link from "next/link";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — AI Agent Tools`,
    description: cat.description,
    alternates: { canonical: `https://aiagenttoolfinder.com/categories/${slug}` },
    openGraph: {
      title: `${cat.name} — AI Agent Tools`,
      description: cat.description,
      url: `https://aiagenttoolfinder.com/categories/${slug}`,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const categoryTools = (tools as Tool[]).filter((t) => t.category === slug);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://aiagenttoolfinder.com" },
    { name: "Categories", url: "https://aiagenttoolfinder.com/categories/frameworks" },
    { name: cat.name, url: `https://aiagenttoolfinder.com/categories/${slug}` },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <nav className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:text-brand-600">Home</Link> &rsaquo; <Link href="/categories/frameworks" className="hover:text-brand-600">Categories</Link> &rsaquo; <span className="text-slate-800">{cat.name}</span></nav>
      <h1 className="text-3xl font-bold text-slate-900">{cat.name}</h1>
      <p className="text-slate-600 mt-2 mb-8">{cat.description}</p>
      <p className="text-sm text-slate-500 mb-6">{categoryTools.length} tool{categoryTools.length !== 1 ? "s" : ""} in this category</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoryTools.map((t) => (<ToolCard key={t.id} tool={t} />))}
      </div>
      <div className="mt-12 text-center">
        <Link href="/ai-agent-tool-finder" className="inline-block px-6 py-3 bg-brand-600 text-white rounded-xl font-semibold text-sm hover:bg-brand-700 transition-colors">
          Find More Tools →
        </Link>
      </div>
    </div>
  );
}
