import { NextResponse } from "next/server";
import { z } from "zod";
import { getAIResponse } from "@/lib/chat/respond";

const chatSchema = z.object({
  message: z.string().min(1, "Message is required").max(1000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .max(10)
    .optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, history } = chatSchema.parse(body);

    const { reply, source } = await getAIResponse(message, history ?? []);

    return NextResponse.json({
      success: true,
      reply,
      source,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 });
    }
    console.error("[API] Chat error:", error);
    return NextResponse.json({ error: "Failed to get response" }, { status: 500 });
  }
}
