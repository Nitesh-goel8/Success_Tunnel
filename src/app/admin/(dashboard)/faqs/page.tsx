import { faqs } from "@/constants/faqs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AdminFAQsPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-8">FAQs</h1>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <Card key={faq.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">{faq.question}</CardTitle>
              <Badge variant="outline">{faq.category}</Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-muted">{faq.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
