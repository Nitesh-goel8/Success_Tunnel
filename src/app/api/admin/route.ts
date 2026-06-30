import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (!profile || !["admin", "editor"].includes(profile.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [contacts, bookings, subscribers] = await Promise.all([
      supabase.from("contact_enquiries").select("*", { count: "exact", head: true }),
      supabase.from("consultation_bookings").select("*", { count: "exact", head: true }),
      supabase.from("newsletter_subscribers").select("*", { count: "exact", head: true }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        contacts: contacts.count ?? 0,
        bookings: bookings.count ?? 0,
        subscribers: subscribers.count ?? 0,
        user: { email: user.email, role: profile.role },
      },
    });
  } catch (error) {
    console.error("[API] Admin stats error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
