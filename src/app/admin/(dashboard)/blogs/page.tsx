import { blogPosts } from "@/constants/blog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default function AdminBlogsPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-2">Blog Posts</h1>
      <p className="text-text-muted mb-8">Manage blog content and publications.</p>

      <div className="space-y-4">
        {blogPosts.map((post) => (
          <Card key={post.slug}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                <p className="text-xs text-text-muted mt-1">{formatDate(post.publishedAt)} · {post.author.name}</p>
              </div>
              <Badge>{post.category}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-muted">{post.excerpt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
