import { MessageSquare, Calendar, Mail, Users, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

async function getStats() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/admin`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      return data.data;
    }
  } catch {
    // Fallback stats for development
  }
  return { contacts: 0, bookings: 0, subscribers: 0 };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    { title: "Contact Enquiries", value: stats.contacts, icon: MessageSquare, color: "text-secondary" },
    { title: "Consultation Bookings", value: stats.bookings, icon: Calendar, color: "text-accent" },
    { title: "Newsletter Subscribers", value: stats.subscribers, icon: Mail, color: "text-success" },
    { title: "Active Clients", value: "15,000+", icon: Users, color: "text-warning" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-primary">Dashboard</h1>
        <p className="text-text-muted mt-1">Welcome to Success Tunnel admin panel</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-text-muted">{card.title}</CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-secondary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { href: "/admin/contacts", label: "View Contact Enquiries" },
              { href: "/admin/bookings", label: "Manage Consultation Bookings" },
              { href: "/admin/blogs", label: "Create New Blog Post" },
              { href: "/admin/services", label: "Edit Services" },
            ].map((action) => (
              <a
                key={action.href}
                href={action.href}
                className="block px-4 py-3 rounded-xl border border-border hover:bg-secondary/5 hover:border-secondary/20 transition-colors text-sm font-medium text-primary"
              >
                {action.label} →
              </a>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Website", status: "Online", color: "text-success" },
              { label: "Database", status: process.env.NEXT_PUBLIC_SUPABASE_URL ? "Connected" : "Not Configured", color: process.env.NEXT_PUBLIC_SUPABASE_URL ? "text-success" : "text-warning" },
              { label: "Email (Resend)", status: process.env.RESEND_API_KEY ? "Active" : "Not Configured", color: process.env.RESEND_API_KEY ? "text-success" : "text-warning" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between px-4 py-3 rounded-xl border border-border">
                <span className="text-sm text-text-muted">{item.label}</span>
                <span className={`text-sm font-medium ${item.color}`}>{item.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
