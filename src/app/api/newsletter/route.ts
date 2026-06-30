import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations/schemas";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = newsletterSchema.parse(body);

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminClient();
      const { error } = await supabase.from("newsletter_subscribers").insert({
        email: validated.email,
      });
      if (error) {
        if (error.code === "23505") {
          return NextResponse.json({ error: "You're already subscribed!" }, { status: 409 });
        }
        throw error;
      }
    }

    return NextResponse.json({
      success: true,
      message: "Successfully subscribed to our newsletter.",
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }
    console.error("[API] Newsletter error:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
