import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ContactCTA } from "@/components/home/ContactCTA";
import { blogPosts, getBlogBySlug, getRelatedPosts } from "@/constants/blog";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [{ url: post.image }],
    },
    alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, post.category);
  const articleSchema = generateArticleSchema(post);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "Blog", url: `${siteConfig.url}/blog` },
    { name: post.title, url: `${siteConfig.url}/blog/${slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article>
        <section className="relative pt-32 pb-12">
          <div className="absolute inset-0">
            <Image src={post.image} alt={post.title} fill className="object-cover" priority sizes="100vw" />
            <div className="absolute inset-0 hero-gradient" />
          </div>
          <div className="container-custom relative z-10 max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-6">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-white/20 text-white border-0">{post.category}</Badge>
              <span className="flex items-center gap-1 text-sm text-white/60">
                <Clock className="h-4 w-4" /> {post.readingTime} min read
              </span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-3 mt-6">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src={post.author.image} alt={post.author.name} fill className="object-cover" sizes="40px" />
              </div>
              <div>
                <div className="text-sm font-medium text-white">{post.author.name}</div>
                <div className="text-xs text-white/60">{post.author.role} · {formatDate(post.publishedAt)}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-3xl">
            <div className="prose prose-lg max-w-none text-text-muted leading-relaxed">
              {post.content.split("\n\n").map((paragraph, i) => {
                if (paragraph.startsWith("## ")) {
                  return <h2 key={i} className="font-heading text-2xl font-bold text-primary mt-8 mb-4">{paragraph.replace("## ", "")}</h2>;
                }
                if (paragraph.startsWith("### ")) {
                  return <h3 key={i} className="font-heading text-xl font-semibold text-primary mt-6 mb-3">{paragraph.replace("### ", "")}</h3>;
                }
                if (paragraph.startsWith("- ") || paragraph.startsWith("1. ")) {
                  const items = paragraph.split("\n").filter(Boolean);
                  return (
                    <ul key={i} className="list-disc pl-6 space-y-2 my-4">
                      {items.map((item, j) => (
                        <li key={j}>{item.replace(/^[-\d.]+\s*/, "")}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={i} className="mb-4">{paragraph}</p>;
              })}
            </div>

            <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-border">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">{tag}</Badge>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom max-w-3xl">
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">Related Articles</h2>
              <div className="space-y-4">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group flex gap-4 rounded-xl border border-border p-4 card-hover"
                  >
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                      <Image src={rel.image} alt={rel.title} fill className="object-cover" sizes="96px" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-primary group-hover:text-secondary transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-text-muted mt-1 line-clamp-2">{rel.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <ContactCTA />
    </>
  );
}
