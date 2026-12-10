export type KnowledgeEntry = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
};

export const realEstateKnowledge: KnowledgeEntry[] = [
  {
    id: "buying-process",
    question: "What is the process for buying a property in Monaco?",
    answer: "The usual process includes agreeing on terms, signing a preliminary sale agreement (Compromis de Vente), paying a deposit into a notary's escrow account, completing identity and source-of-funds checks, and signing the final deed (Acte de Vente). Timing and requirements depend on the property and buyer's circumstances, so our team recommends confirming the details with a local notary.",
    keywords: ["buy", "buying", "purchase", "process", "monaco", "foreign", "notary", "deposit", "deed"],
  },
  {
    id: "confidentiality",
    question: "How do you protect client confidentiality?",
    answer: "Client confidentiality is central to our advisory process. We use controlled sharing of property information and can coordinate with appropriate legal and professional advisers on ownership structures where lawful. Identity checks and other legally required disclosures still apply.",
    keywords: ["privacy", "confidential", "confidentiality", "nda", "anonymous", "trust", "ownership", "security"],
  },
  {
    id: "off-market",
    question: "Can you help me find off-market properties?",
    answer: "Yes. Elite Homes can discuss discreet, off-market opportunities, subject to availability and client suitability. Share your preferred location, property type and budget so an advisor can check relevant opportunities. Availability is not guaranteed.",
    keywords: ["off market", "private listing", "exclusive", "unlisted", "discreet", "availability"],
  },
  {
    id: "virtual-tours",
    question: "Do you offer virtual property tours?",
    answer: "Virtual viewings can be arranged for selected properties. Depending on the listing, options may include a live video walkthrough, 3D viewing or additional photos and videos. Ask the advisor handling the property to confirm what is available.",
    keywords: ["virtual", "tour", "viewing", "video", "remote", "3d", "inspection"],
  },
  {
    id: "costs",
    question: "What costs should I budget for when buying?",
    answer: "Purchase costs vary by country, property type and transaction structure. They may include notary or legal fees, registration or transfer taxes, escrow, title and due-diligence costs. Ask for a jurisdiction-specific estimate before making an offer; any figures shown on this demo are illustrative, not a quote.",
    keywords: ["cost", "costs", "fees", "tax", "taxes", "closing", "budget", "notary", "transfer"],
  },
  {
    id: "relocation",
    question: "Can you help with relocation?",
    answer: "The concierge team can help coordinate relocation-related introductions and services, such as residency advisers, schools and local service providers. Eligibility and third-party services are handled by the relevant specialists.",
    keywords: ["relocation", "move", "residency", "school", "concierge", "family"],
  },
  {
    id: "rental-yield",
    question: "How are rental yields estimated?",
    answer: "A rental-yield estimate compares expected rental income with the property's purchase price. A more useful net estimate also accounts for vacancy, management fees, maintenance, insurance and local taxes. Actual returns are not guaranteed and depend on market conditions.",
    keywords: ["rental", "rent", "yield", "investment", "return", "income", "occupancy"],
  },
  {
    id: "crypto",
    question: "Can I buy property with cryptocurrency?",
    answer: "Some transactions may support a compliant conversion of cryptocurrency into fiat through appropriately licensed providers. This depends on the jurisdiction, counterparties and enhanced identity and source-of-funds checks. Availability must be confirmed for each transaction.",
    keywords: ["crypto", "cryptocurrency", "bitcoin", "btc", "ethereum", "eth", "payment"],
  },
  {
    id: "timeline",
    question: "How long does a property purchase take?",
    answer: "There is no single timeline. A straightforward cash purchase may complete faster than a transaction involving financing, cross-border transfers, complex ownership structures or additional due diligence. The notary and legal advisers can provide a realistic schedule once the details are known.",
    keywords: ["how long", "timeline", "time", "close", "closing", "purchase", "days"],
  },
  {
    id: "trophy-assets",
    question: "What makes a property a trophy asset?",
    answer: "A trophy asset is generally a rare property with distinctive, hard-to-replicate qualities such as an exceptional location, architectural significance, privacy, views or scarce land. Whether it is a sound investment is a separate question and requires property-specific analysis.",
    keywords: ["trophy", "asset", "unique", "luxury", "prime", "architecture", "investment"],
  },
  {
    id: "contact",
    question: "How can I speak with an Elite Homes advisor?",
    answer: "Use the contact form on this website to send an inquiry. Include the location, property type, approximate budget and preferred timeframe so the team can route your request.",
    keywords: ["contact", "advisor", "agent", "consultation", "appointment", "whatsapp", "speak"],
  },
];

const stopWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "can", "do", "does", "for", "from",
  "how", "i", "in", "is", "it", "me", "my", "of", "on", "or", "the", "to",
  "what", "when", "where", "with", "you", "your", "we", "our", "please",
]);

function tokenize(value: string): string[] {
  return value.toLowerCase().match(/[a-z0-9]+/g)?.filter((term) => !stopWords.has(term)) ?? [];
}

export function retrieveKnowledge(query: string) {
  const queryTerms = new Set(tokenize(query));
  if (queryTerms.size === 0) return null;

  const ranked = realEstateKnowledge
    .map((entry) => {
      const questionTerms = new Set(tokenize(entry.question));
      const keywordPhrases = entry.keywords.map((keyword) => ({
        phrase: keyword.toLowerCase(),
        terms: tokenize(keyword),
      }));

      let score = 0;
      for (const keyword of keywordPhrases) {
        const phraseMatch = query.toLowerCase().includes(keyword.phrase);
        const termMatches = keyword.terms.filter((term) => queryTerms.has(term)).length;
        if (phraseMatch) score += 4;
        else if (termMatches > 0) score += Math.min(3, termMatches * 2);
      }

      for (const term of questionTerms) {
        if (queryTerms.has(term)) score += 1;
      }

      return { entry, score };
    })
    .sort((a, b) => b.score - a.score);

  const best = ranked[0];
  const runnerUp = ranked[1];
  if (!best || best.score < 4) return null;
  if (runnerUp && best.score - runnerUp.score < 2) return null;
  return best.entry;
}
