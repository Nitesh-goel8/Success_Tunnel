import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

async function getContacts() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/contact`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      return data.data || [];
    }
  } catch {
    // fallback
  }
  return [];
}

export default async function AdminContactsPage() {
  const contacts = await getContacts();

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-8">Contact Enquiries</h1>

      {contacts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-text-muted">
            No contact enquiries yet. They will appear here when visitors submit the contact form.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {contacts.map((contact: {
            id: string;
            name: string;
            email: string;
            phone: string;
            service: string;
            message: string;
            status: string;
            created_at: string;
          }) => (
            <Card key={contact.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">{contact.name}</CardTitle>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  contact.status === "new" ? "bg-secondary/10 text-secondary" : "bg-success/10 text-success"
                }`}>
                  {contact.status}
                </span>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div><span className="text-text-muted">Email:</span> {contact.email}</div>
                  <div><span className="text-text-muted">Phone:</span> {contact.phone}</div>
                  <div><span className="text-text-muted">Service:</span> {contact.service}</div>
                  <div><span className="text-text-muted">Date:</span> {formatDate(contact.created_at)}</div>
                </div>
                {contact.message && (
                  <p className="mt-4 text-sm text-text-muted border-t border-border pt-4">{contact.message}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
