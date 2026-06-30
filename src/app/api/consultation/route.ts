import { NextResponse } from "next/server";
import { consultationSchema } from "@/lib/validations/schemas";
import { sendConsultationNotification } from "@/lib/email/resend";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = consultationSchema.parse(body);

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminClient();
      const { error } = await supabase.from("consultation_bookings").insert({
        name: validated.name,
        phone: validated.phone,
        email: validated.email,
        preferred_date: validated.preferred_date,
        preferred_time: validated.preferred_time,
        service: validated.service,
        message: validated.message || null,
        status: "pending",
      });
      if (error) console.error("[DB] Booking insert error:", error.message);
    }

    await sendConsultationNotification(validated);

    return NextResponse.json({
      success: true,
      message: "Your consultation has been booked successfully.",
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }
    console.error("[API] Consultation error:", error);
    return NextResponse.json({ error: "Failed to book consultation" }, { status: 500 });
  }
}

export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return NextResponse.json({ success: true, data: [] });
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("consultation_bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[API] Consultation GET error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}
