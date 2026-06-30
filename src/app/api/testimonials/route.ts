import { NextResponse } from "next/server";
import { testimonials } from "@/constants/testimonials";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");

      if (!error && data && data.length > 0) {
        return NextResponse.json({ success: true, data });
      }
    }

    return NextResponse.json({ success: true, data: testimonials });
  } catch (error) {
    console.error("[API] Testimonials error:", error);
    return NextResponse.json({ success: true, data: testimonials });
  }
}
