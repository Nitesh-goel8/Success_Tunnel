import { NextResponse } from "next/server";
import { blogPosts } from "@/constants/blog";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return NextResponse.json({ success: true, data });
      }
    }

    return NextResponse.json({ success: true, data: blogPosts });
  } catch (error) {
    console.error("[API] Blog error:", error);
    return NextResponse.json({ success: true, data: blogPosts });
  }
}
