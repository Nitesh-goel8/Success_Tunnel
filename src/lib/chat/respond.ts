import { buildSystemPrompt, getKnowledgeSnippets } from "./knowledge";
import { faqs } from "@/constants/faqs";
import { siteConfig } from "@/config/site";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function scoreMatch(message: string, keywords: string[]): number {
  const lower = message.toLowerCase();
  let score = 0;
  for (const keyword of keywords) {
    if (lower.includes(keyword.toLowerCase())) {
      score += keyword.split(" ").length;
    }
  }
  return score;
}

export function getRuleBasedResponse(message: string): string {
  const snippets = getKnowledgeSnippets();

  let bestScore = 0;
  let bestAnswer = "";

  for (const snippet of snippets) {
    const score = scoreMatch(message, snippet.keywords);
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = snippet.answer;
    }
  }

  if (bestScore > 0) return bestAnswer;

  // Fuzzy match against FAQs
  let bestFaqScore = 0;
  let bestFaqAnswer = "";

  for (const faq of faqs) {
    const qWords = faq.question.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
    const score = qWords.filter((w) => message.toLowerCase().includes(w)).length;
    if (score > bestFaqScore) {
      bestFaqScore = score;
      bestFaqAnswer = faq.answer;
    }
  }

  if (bestFaqScore >= 2) return bestFaqAnswer;

  return `I'd love to help with that! For detailed or personal advice, I recommend:\n\n📅 **Book a free consultation** — ${siteConfig.url}/book-consultation\n💬 **WhatsApp** — ${siteConfig.links.whatsapp}\n📞 **Call** — ${siteConfig.phone}\n\nOr try asking about our services, pricing, booking, NRI support, or contact details.`;
}

export async function getAIResponse(
  message: string,
  history: ChatMessage[] = []
): Promise<{ reply: string; source: "openai" | "rules" }> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return { reply: getRuleBasedResponse(message), source: "rules" };
  }

  try {
    const messages = [
      { role: "system" as const, content: buildSystemPrompt() },
      ...history.slice(-6).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user" as const, content: message },
    ];

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages,
        max_tokens: 400,
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      console.error("[Chat] OpenAI error:", await res.text());
      return { reply: getRuleBasedResponse(message), source: "rules" };
    }

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return { reply: getRuleBasedResponse(message), source: "rules" };
    }

    return { reply: reply.trim(), source: "openai" };
  } catch (error) {
    console.error("[Chat] OpenAI fetch error:", error);
    return { reply: getRuleBasedResponse(message), source: "rules" };
  }
}
