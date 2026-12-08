import { NextResponse } from "next/server";
import { retrieveKnowledge } from "@/data/realEstateKnowledge";

export const runtime = "nodejs";

type IncomingHistoryMessage = {
  role: "user" | "assistant";
  content: string;
};

type GeminiHistoryMessage = {
  role: "user" | "model";
  content: string;
};

type ChatRequest = {
  message?: unknown;
  history?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: "Please keep your message under 1,000 characters." },
        { status: 400 },
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "The assistant is not configured yet. Add GEMINI_API_KEY to the server environment." },
        { status: 503 },
      );
    }

    const history: GeminiHistoryMessage[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (item): item is IncomingHistoryMessage =>
              typeof item === "object" &&
              item !== null &&
              "role" in item &&
              "content" in item &&
              ((item as IncomingHistoryMessage).role === "user" ||
                (item as IncomingHistoryMessage).role === "assistant") &&
              typeof (item as IncomingHistoryMessage).content === "string",
          )
          .slice(-8)
          .map((item) => ({
            role: item.role === "assistant" ? "model" : "user",
            content: item.content.slice(0, 1000),
          }))
      : [];

    const retrievalQuery = [
      ...history.filter((item) => item.role === "user").map((item) => item.content),
      message,
    ].join(" ");
    const match = retrieveKnowledge(retrievalQuery);
    const knowledgeContext = match
      ? `Relevant FAQ entry:
Question: ${match.question}
Answer: ${match.answer}`
      : "No directly relevant FAQ entry was found for this question.";

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    const geminiResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      cache: "no-store",
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: `You are the Elite Homes website's real-estate concierge assistant.
Answer clearly, naturally and concisely. Use the supplied FAQ context as your source of truth.
Do not invent property listings, availability, prices, yields, legal or tax advice, fees, timelines, or company policies.
If the FAQ context does not contain the answer, say that you do not have confirmed information and direct the visitor to the Elite Homes contact form or WhatsApp concierge.
You may explain general concepts, but clearly distinguish them from confirmed Elite Homes information.
Never claim to have checked live listings or contacted an advisor.

Knowledge context:
${knowledgeContext}`,
            },
          ],
        },
        contents: [
          ...history.map((item) => ({
            role: item.role,
            parts: [{ text: item.content }],
          })),
          { role: "user", parts: [{ text: message }] },
        ],
        generationConfig: {
          thinkingConfig: { thinkingLevel: "MINIMAL" },
          temperature: 0.3,
          maxOutputTokens: 512,
        },
      }),
    });

    const result = (await geminiResponse.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      error?: { message?: string };
    };

    if (!geminiResponse.ok) {
      console.error("Gemini API request failed:", geminiResponse.status, result.error?.message);
      return NextResponse.json(
        { error: "The AI service could not complete that request. Please try again shortly." },
        { status: geminiResponse.status === 429 ? 429 : 502 },
      );
    }

    const answer = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();

    if (!answer) {
      return NextResponse.json(
        { error: "The AI service returned an empty response. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chat API route error:", error);
    return NextResponse.json(
      { error: "Something went wrong while processing your message." },
      { status: 500 },
    );
  }
}
