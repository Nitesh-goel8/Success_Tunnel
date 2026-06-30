import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export default function AdminSettingsPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-8">Site Settings</h1>

      <div className="space-y-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-text-muted">Site Name</span>
              <span className="font-medium">{siteConfig.name}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-text-muted">Site URL</span>
              <span className="font-medium">{siteConfig.url}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-text-muted">Phone</span>
              <span className="font-medium">{siteConfig.phone}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-text-muted">Email</span>
              <span className="font-medium">{siteConfig.email}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <span className="text-text-muted block mb-1">Meta Description</span>
              <p className="text-text">{siteConfig.description}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Environment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              { key: "Supabase", configured: !!process.env.NEXT_PUBLIC_SUPABASE_URL },
              { key: "Resend Email", configured: !!process.env.RESEND_API_KEY },
              { key: "Site URL", configured: !!process.env.NEXT_PUBLIC_SITE_URL },
            ].map((env) => (
              <div key={env.key} className="flex justify-between py-2 border-b border-border last:border-0">
                <span className="text-text-muted">{env.key}</span>
                <span className={`font-medium ${env.configured ? "text-success" : "text-warning"}`}>
                  {env.configured ? "Configured" : "Not Set"}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
