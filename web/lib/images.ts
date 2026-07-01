// =============================================================================
// StockPilot — Curated Unsplash imagery
// High-resolution, license-free photography (Unsplash License) referenced by
// URL so the repository stays lean. Sizing is controlled per-usage via params.
// =============================================================================

const base = (id: string) => `https://images.unsplash.com/${id}`;

export const img = (id: string, w = 2400, q = 80) =>
  `${base(id)}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  // Cinematic full-bleed hero — modern warehouse / logistics
  hero: "photo-1553413077-190dd305871c",
  // Deep, atmospheric secondary hero — data / circuitry
  heroAlt: "photo-1518770660439-4636190af475",
  // Retail / shelves
  retail: "photo-1441986300917-64674bd600d8",
  // Analytics / dashboards
  analytics: "photo-1551288049-bebda4e38f71",
  // Warehouse operations
  warehouse: "photo-1586528116311-ad8dd3c8310d",
  // Hardware components / tech
  hardware: "photo-1591799264318-7e6ef8ddb7ea",
  // Team / operators
  team: "photo-1522071820081-009f0129c71c",
  // Server room / infrastructure
  infra: "photo-1558494949-ef010cbdcc31",
  // Boxes / fulfilment
  fulfilment: "photo-1607083206968-13611e3d76db",
};

export type ImageKey = keyof typeof images;
