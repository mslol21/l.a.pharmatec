import { describe, expect, it } from "vitest";
import { FAQ, SEO_GRAPH } from "@/lib/seo";

describe("SEO público", () => {
  it("declara a organização existente e relaciona os três serviços", () => {
    const entities = SEO_GRAPH["@graph"];
    const org = entities.find(entity => entity["@type"] === "Organization");
    expect(org?.["@id"]).toBe("https://www.lapharmatec.com.br/#organization");
    const services = entities.filter(entity => entity["@type"] === "Service");
    expect(services).toHaveLength(3);
    expect(services.every(service => "provider" in service && service.provider?.["@id"] === org?.["@id"])).toBe(true);
    expect(JSON.stringify(SEO_GRAPH)).not.toMatch(/aggregateRating|priceRange|openingHours/);
  });
  it("mantém perguntas e respostas úteis e únicas", () => {
    expect(FAQ).toHaveLength(4);
    expect(new Set(FAQ.map(({question}) => question)).size).toBe(4);
    expect(FAQ.every(({answer}) => answer.length > 40)).toBe(true);
  });
});
