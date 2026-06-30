import { testimonials } from "@/constants/testimonials";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function AdminTestimonialsPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-8">Testimonials</h1>

      <div className="grid md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <Card key={t.id}>
            <CardHeader>
              <CardTitle className="text-base">{t.name}</CardTitle>
              <p className="text-xs text-text-muted">{t.role}, {t.company}</p>
            </CardHeader>
            <CardContent>
              <div className="flex gap-1 mb-2">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-sm text-text-muted line-clamp-3">&ldquo;{t.content}&rdquo;</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
