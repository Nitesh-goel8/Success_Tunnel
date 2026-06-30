import { services } from "@/constants/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminServicesPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-2">Services</h1>
      <p className="text-text-muted mb-8">Manage your consultancy services. Connect Supabase to enable full CRUD operations.</p>

      <div className="space-y-4">
        {services.map((service) => (
          <Card key={service.slug}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{service.title}</CardTitle>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-success/10 text-success">Active</span>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-muted">{service.shortDescription}</p>
              <div className="flex gap-4 mt-3 text-xs text-text-muted">
                <span>{service.benefits.length} benefits</span>
                <span>{service.process.length} process steps</span>
                <span>{service.pricing.length} pricing tiers</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
