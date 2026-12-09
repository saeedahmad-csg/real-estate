import { NextResponse } from "next/server";
import { propertiesData, type Property } from "@/data/properties";
import { retrieveKnowledge } from "@/data/realEstateKnowledge";

export const runtime = "nodejs";

type IncomingHistoryMessage = { role: "user" | "assistant"; content: string };
type GeminiHistoryMessage = { role: "user" | "model"; content: string };
type ChatRequest = { message?: unknown; history?: unknown };

function findPropertyMatches(query: string): Property[] | null {
  const normalized = query.toLowerCase();
  const propertyIntent =
    /\b(property|properties|listing|listings|home|homes|house|houses|villa|villas|apartment|apartments|penthouse|penthouses|commercial|plot|plots|bedroom|bedrooms|beds|buy|buying|purchase|show me|find me|looking for)\b/.test(normalized) ||
    propertiesData.some((property) => normalized.includes(property.location.toLowerCase()));

  if (!propertyIntent) return null;

  let matches = [...propertiesData];
  const location = propertiesData.find((property) =>
    normalized.includes(property.location.toLowerCase()),
  )?.location;
  if (location) matches = matches.filter((property) => property.location === location);

  const typeMap: Array<{ pattern: RegExp; type: Property["type"] }> = [
    { pattern: /\b(villas?)\b/, type: "Villa" },
    { pattern: /\b(apartments?)\b/, type: "Apartment" },
    { pattern: /\b(penthouses?)\b/, type: "Penthouse" },
    { pattern: /\b(commercial|office|offices)\b/, type: "Commercial" },
    { pattern: /\b(plots?|land)\b/, type: "Plots" },
  ];
  const requestedType = typeMap.find(({ pattern }) => pattern.test(normalized))?.type;
  if (requestedType) matches = matches.filter((property) => property.type === requestedType);

  const bedroomMatch = normalized.match(/(\d+)\s*(?:\+\s*)?(?:bed|beds|bedroom|bedrooms|br)\b/);
  if (bedroomMatch) {
    const minimumBeds = Number(bedroomMatch[1]);
    matches = matches.filter((property) => (property.beds ?? 0) >= minimumBeds);
  }

  const budgetMatch = normalized.match(
    /(?:under|below|less than|max(?:imum)?|budget(?: of)?|up to)\s*\$?\s*(\d+(?:\.\d+)?)\s*(million|m|k|billion|b)?\b/,
  );
  if (budgetMatch) {
    const amount = Number(budgetMatch[1]);
    const suffix = budgetMatch[2]?.toLowerCase();
    const multiplier =
      suffix === "b" || suffix === "billion" ? 1_000_000_000 :
      suffix === "m" || suffix === "million" ? 1_000_000 :
      suffix === "k" ? 1_000 : 1;
    matches = matches.filter((property) => property.price <= amount * multiplier);
  }

  return matches.slice(0, 5);
}

function formatPropertyContext(properties: Property[] | null) {
  if (properties === null) return "No property search was requested.";
  if (properties.length === 0) {
    return "No sample listings match the visitor's stated filters. Do not invent alternatives; ask whether they would like to broaden the search.";
  }

  return properties.map((property) => [
    `Name: ${property.name}`,
    `Type: ${property.type}`,
    `Location: ${property.location}`,
    `Price: $${property.price.toLocaleString("en-US")} USD`,
    property.beds !== undefined ? `Bedrooms: ${property.beds}` : null,
    property.baths !== undefined ? `Bathrooms: ${property.baths}` : null,
    `Area: ${property.area.toLocaleString("en-US")} sq ft`,
    `Description: ${property.description}`,
    `Features: ${property.features.join(", ")}`,
    "Status: Sample demo listing; live availability is not verified.",
  ].filter(Boolean).join("\n")).join("\n\n---\n\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
    if (message.length > 1000) {
      return NextResponse.json({ error: "Please keep your message under 1,000 characters." }, { status: 400 });
    }

    const history: GeminiHistoryMessage[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (item): item is IncomingHistoryMessage =>
              typeof item === "object" && item !== null &&
              "role" in item && "content" in item &&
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

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "The assistant is not configured yet. Add GEMINI_API_KEY to the server environment." },
        { status: 503 },
      );
    }

    const retrievalQuery = [
      ...history.filter((item) => item.role === "user").map((item) => item.content),
      message,
    ].join(" ");
    const faqMatch = retrieveKnowledge(retrievalQuery);
    const knowledgeContext = faqMatch
      ? `Relevant FAQ entry:\nQuestion: ${faqMatch.question}\nAnswer: ${faqMatch.answer}`
      : "No directly relevant FAQ entry was found for this question.";
    const propertyMatches = findPropertyMatches(retrievalQuery);
    const propertyContext = formatPropertyContext(propertyMatches);

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const geminiResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      cache: "no-store",
      body: JSON.stringify({
        systemInstruction: {
          parts: [{
            text: `You are the Elite Homes website's real-estate concierge assistant.
Answer clearly, naturally and concisely. Use the supplied FAQ and property data as your source of truth.
When property matches are supplied, recommend only those exact listings and accurately state their names, locations, USD prices, bedrooms and features.
Always label listings as sample/demo data. Their live availability has not been verified.
If no sample listings match, say so and ask which filter the visitor can relax. Never invent listings or claim to have checked live inventory.
Do not invent prices, availability, yields, legal or tax advice, fees, timelines, or company policies.
If FAQ context does not contain an answer, say you do not have confirmed information and direct the visitor to the website contact form.
You may explain general concepts, but distinguish them from confirmed Elite Homes information. Never promise investment returns or provide personalized financial advice.
Do not mention WhatsApp.

FAQ knowledge context:
${knowledgeContext}

Property search results:
${propertyContext}`,
          }],
        },
        contents: [
          ...history.map((item) => ({ role: item.role, parts: [{ text: item.content }] })),
          { role: "user", parts: [{ text: message }] },
        ],
        generationConfig: {
          thinkingConfig: { thinkingLevel: "MINIMAL" },
          temperature: 0.3,
          maxOutputTokens: 700,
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

    const answer = result.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
    if (!answer) {
      return NextResponse.json({ error: "The AI service returned an empty response. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chat API route error:", error);
    return NextResponse.json({ error: "Something went wrong while processing your message." }, { status: 500 });
  }
}