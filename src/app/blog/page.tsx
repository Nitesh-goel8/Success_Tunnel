import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/constants/blog";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Expert insights on business, finance, education, and real estate from Success Tunnel's advisory team.",
};

export default function BlogPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-primary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 text-white/90">
              Blog
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Insights & Expertise
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Stay informed with expert analysis, market trends, and actionable advice from our advisory team.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-border bg-card overflow-hidden card-hover"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge>{post.category}</Badge>
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="h-3 w-3" />
                      {post.readingTime} min read
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-semibold text-primary group-hover:text-secondary transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-text-muted line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden">
                        <Image src={post.author.image} alt={post.author.name} fill className="object-cover" sizes="32px" />
                      </div>
                      <span className="text-xs text-text-muted">{post.author.name}</span>
                    </div>
                    <span className="text-xs text-text-muted">{formatDate(post.publishedAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
