import { Card, CardContent } from "@/components/ui/card";

export default function AdminNewsletterPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-2">Newsletter Subscribers</h1>
      <p className="text-text-muted mb-8">View and manage newsletter subscriptions.</p>

      <Card>
        <CardContent className="py-12 text-center text-text-muted">
          Newsletter subscribers will appear here once Supabase is connected and visitors subscribe via the website.
        </CardContent>
      </Card>
    </div>
  );
}
