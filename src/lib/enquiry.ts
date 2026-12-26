export const enquiryServices = {
  website: "Business website",
  "web-development": "Website development",
  wordpress: "WordPress development",
  "wordpress-maintenance": "WordPress maintenance",
  "website-maintenance": "Website maintenance",
  ecommerce: "E-commerce website",
  shopify: "Shopify website",
  woocommerce: "WooCommerce website",
  software: "Custom software",
  app: "Mobile application",
  crm: "CRM and lead management",
  booking: "Booking or ordering system",
  seo: "SEO",
  "digital-marketing": "Digital marketing",
  "ai-automation": "AI automation",
  whatsapp: "WhatsApp automation",
  analytics: "Analytics and reporting",
  other: "Something else",
} as const;

const aliases: Record<string, keyof typeof enquiryServices> = {
  woo: "woocommerce", maintenance: "website-maintenance", automation: "ai-automation",
};
export function enquiryPrefill(search: string) {
  const params = new URLSearchParams(search);
  const token = (params.get("service") ?? "").trim().toLowerCase();
  const service = Object.hasOwn(enquiryServices, token) ? token : Object.hasOwn(aliases, token) ? aliases[token] : "";
  const selectedMarket = (params.get("market") ?? params.get("country") ?? "").toLowerCase();
  const market = ["uk", "uae", "gcc", "au"].includes(selectedMarket) && (!token || service) ? selectedMarket : "";
  const audience = ["uk", "uae", "gcc"].includes(market) && params.get("audience") === "agency" ? "agency" : "";
  return { service, market, audience };
}

export function enquiryServiceLabel(service: string) {
  return Object.hasOwn(enquiryServices, service) ? enquiryServices[service as keyof typeof enquiryServices] : "";
}

export async function confirmEnquiry(action: string, fields: FormData, post: typeof fetch = fetch) {
  const response = await post(action, {
    method: "POST",
    body: fields,
    headers: { Accept: "application/json" },
    redirect: "error",
    credentials: "omit",
  });
  if (!response.ok || !response.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    throw new Error("Enquiry acceptance was not confirmed");
  }
  const result: unknown = await response.json();
  const success = result && typeof result === "object" && "success" in result ? result.success : undefined;
  if (success !== true && success !== "true") throw new Error("Enquiry acceptance was not confirmed");
}
