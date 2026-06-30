import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

async function getBookings() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/consultation`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      return data.data || [];
    }
  } catch {
    // fallback
  }
  return [];
}

export default async function AdminBookingsPage() {
  const bookings = await getBookings();

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-8">Consultation Bookings</h1>

      {bookings.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-text-muted">
            No consultation bookings yet. They will appear here when visitors book a consultation.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking: {
            id: string;
            name: string;
            email: string;
            phone: string;
            service: string;
            preferred_date: string;
            preferred_time: string;
            message: string | null;
            status: string;
            created_at: string;
          }) => (
            <Card key={booking.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">{booking.name}</CardTitle>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  booking.status === "pending" ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
                }`}>
                  {booking.status}
                </span>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div><span className="text-text-muted">Email:</span> {booking.email}</div>
                  <div><span className="text-text-muted">Phone:</span> {booking.phone}</div>
                  <div><span className="text-text-muted">Service:</span> {booking.service}</div>
                  <div><span className="text-text-muted">Date:</span> {booking.preferred_date} at {booking.preferred_time}</div>
                </div>
                {booking.message && (
                  <p className="mt-4 text-sm text-text-muted border-t border-border pt-4">{booking.message}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
