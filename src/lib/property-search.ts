import { propertiesData, type Property } from "@/data/properties";

const moneyMultipliers: Record<string, number> = {
  k: 1_000,
  thousand: 1_000,
  m: 1_000_000,
  million: 1_000_000,
  b: 1_000_000_000,
  billion: 1_000_000_000,
};

function parseAmount(raw: string, suffix?: string, inheritedSuffix?: string): number {
  const amount = Number(raw.replace(/,/g, ""));
  const multiplier = moneyMultipliers[(suffix || inheritedSuffix || "").toLowerCase()] ?? 1;
  return amount * multiplier;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export type PropertySearchResult = {
  isSearch: boolean;
  matches: Property[];
  filtersApplied: string[];
};

export function searchProperties(query: string): PropertySearchResult {
  const normalized = query.toLowerCase().replace(/,/g, "");
  const hasSearchLanguage = /\b(show|find|search|list|looking for|do you have|any|available|under|below|above|over|between|from|at least|minimum|up to)\b/.test(normalized);
  const locations = [...new Set(propertiesData.map((property) => property.location))];
  const matchedLocations = locations.filter((location) =>
    new RegExp(`\\b${escapeRegExp(location.toLowerCase())}\\b`).test(normalized),
  );

  const typePatterns: Array<{ type: Property["type"]; pattern: RegExp }> = [
    { type: "Villa", pattern: /\b(villas?|houses?|homes?)\b/ },
    { type: "Apartment", pattern: /\b(apartments?|flats?)\b/ },
    { type: "Penthouse", pattern: /\b(penthouses?)\b/ },
    { type: "Commercial", pattern: /\b(commercial|offices?|office space)\b/ },
    { type: "Plots", pattern: /\b(plots?|land parcels?|land)\b/ },
  ];
  const matchedTypes = typePatterns.filter(({ pattern }) => pattern.test(normalized)).map(({ type }) => type);

  const hasBedroomFilter = /\b(?:bed|beds|bedroom|bedrooms|br)\b/.test(normalized) ||
    /\d+\s*-\s*(?:bed|beds|bedroom|bedrooms)\b/.test(normalized);
  const hasPriceFilter = /\b(under|below|less than|no more than|at most|up to|over|above|more than|at least|minimum|between|from)\b/.test(normalized) && /\d/.test(normalized);
  const explicitPropertySearch = /\b(properties|property|listings|listing|homes|home|houses|house|villas|villa|apartments|apartment|penthouses|penthouse|commercial|plots|plot|land)\b/.test(normalized);
  const isSearch = hasSearchLanguage || explicitPropertySearch || matchedLocations.length > 0 || matchedTypes.length > 0 || hasBedroomFilter || hasPriceFilter;

  if (!isSearch) return { isSearch: false, matches: [], filtersApplied: [] };

  let matches = [...propertiesData];
  const filtersApplied: string[] = [];

  if (matchedLocations.length > 0) {
    matches = matches.filter((property) => matchedLocations.includes(property.location));
    filtersApplied.push(`location: ${matchedLocations.join(", ")}`);
  }

  if (matchedTypes.length > 0) {
    matches = matches.filter((property) => matchedTypes.includes(property.type));
    filtersApplied.push(`type: ${matchedTypes.join(", ")}`);
  }

  const bedroomMatch = normalized.match(/\b(at least|minimum|min\.?|more than|over|up to|at most|maximum|max\.?)?\s*(\d+)\s*(?:\+|-)?\s*(?:bed|beds|bedroom|bedrooms|br)\b/);
  if (bedroomMatch) {
    const qualifier = bedroomMatch[1] ?? "";
    const requestedBeds = Number(bedroomMatch[2]);
    matches = matches.filter((property) => {
      if (property.beds === undefined) return false;
      if (/at least|minimum|min\.?/.test(qualifier)) return property.beds >= requestedBeds;
      if (/more than|over/.test(qualifier)) return property.beds > requestedBeds;
      if (/up to|at most|maximum|max\.?/.test(qualifier)) return property.beds <= requestedBeds;
      return property.beds === requestedBeds;
    });
    filtersApplied.push(`bedrooms: ${qualifier ? qualifier + " " : "exactly "}${requestedBeds}`);
  }

  const amount = "(\\d+(?:\\.\\d+)?)\\s*(billion|million|thousand|b|m|k)?";
  const range = normalized.match(new RegExp(`\\bbetween\\s*\\$?\\s*${amount}\\s*(?:and|to|-)\\s*\\$?\\s*${amount}`)) ??
    normalized.match(new RegExp(`\\bfrom\\s*\\$?\\s*${amount}\\s+to\\s+\\$?\\s*${amount}`)) ??
    (normalized.includes("$") || normalized.includes("million") || normalized.includes("billion") || /\d\s*[kmb]\s*(?:-|to|\s)/.test(normalized)
      ? normalized.match(new RegExp(`\\$?\\s*${amount}\\s*(?:-|to)\\s*\\$?\\s*${amount}`))
      : null);

  if (range) {
    const firstSuffix = range[2];
    const secondSuffix = range[4];
    const lower = parseAmount(range[1], firstSuffix, secondSuffix);
    const upper = parseAmount(range[3], secondSuffix, firstSuffix);
    const min = Math.min(lower, upper);
    const max = Math.max(lower, upper);
    matches = matches.filter((property) => property.price >= min && property.price <= max);
    filtersApplied.push("price range applied");
  } else {
    const upperMatch = normalized.match(new RegExp(`\\b(?:under|below|less than|no more than|at most|up to|budget(?: of)?|max(?:imum)?)\\s*\\$?\\s*${amount}`));
    const lowerMatch = normalized.match(new RegExp(`\\b(?:over|above|more than|at least|minimum|min(?:imum)?)\\s*\\$?\\s*${amount}`));

    if (upperMatch) {
      const maximum = parseAmount(upperMatch[1], upperMatch[2]);
      matches = matches.filter((property) => property.price <= maximum);
      filtersApplied.push(`maximum price: ${maximum.toLocaleString("en-US")}`);
    }
    if (lowerMatch) {
      const minimum = parseAmount(lowerMatch[1], lowerMatch[2]);
      matches = matches.filter((property) => property.price >= minimum);
      filtersApplied.push(`minimum price: ${minimum.toLocaleString("en-US")}`);
    }
  }

  return { isSearch: true, matches, filtersApplied };
}

export function formatPropertySearchResult(result: PropertySearchResult): string {
  if (result.matches.length === 0) {
    return "No sample listings match those filters. You can broaden the location, property type, bedroom count, or budget. All website listings are sample/demo data; live availability has not been verified.";
  }

  const heading = `Found ${result.matches.length} matching sample ${result.matches.length === 1 ? "listing" : "listings"}.`;
  const listings = result.matches.map((property) => {
    const details = [
      `${property.name} (${property.type})`,
      `Location: ${property.location}`,
      `Price: $${property.price.toLocaleString("en-US")} USD`,
      property.beds !== undefined ? `Bedrooms: ${property.beds}` : "Bedrooms: Not applicable",
      property.baths !== undefined ? `Bathrooms: ${property.baths}` : null,
      `Area: ${property.area.toLocaleString("en-US")} sq ft`,
      `Features: ${property.features.join("; ")}`,
    ].filter(Boolean);
    return details.map((line) => `- ${line}`).join("\n");
  });

  return `${heading}\n\n${listings.join("\n\n")}\n\nThese are sample/demo listings. Live availability has not been verified.`;
}

export function formatAllPropertyContext(): string {
  return propertiesData.map((property) => [
    `Name: ${property.name}`,
    `Type: ${property.type}`,
    `Location: ${property.location}`,
    `Price: $${property.price.toLocaleString("en-US")} USD`,
    property.beds !== undefined ? `Bedrooms: ${property.beds}` : "Bedrooms: Not applicable",
    property.baths !== undefined ? `Bathrooms: ${property.baths}` : null,
    `Area: ${property.area.toLocaleString("en-US")} sq ft`,
    `Features: ${property.features.join(", ")}`,
    "Status: Sample demo listing. Live availability is not verified. No exact street address is provided in the dataset.",
  ].filter(Boolean).join("\n")).join("\n\n---\n\n");
}
