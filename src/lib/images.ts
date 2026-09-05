// Central image registry for Oh! My Desserts & Snacks.
// Local images are stored in /public/images.

export function img(id: string, w = 1200, q = 75) {
  // Local image path
  if (id.startsWith("/")) {
    return id;
  }

  // Unsplash placeholder
  return `https://images.unsplash.com/${id}?w=${w}&q=${q}&fit=crop&auto=format`;
}

export const photos = {
  // ─────────────────────────────────────────────
  // HERO
  // ─────────────────────────────────────────────

  heroWeddingExperience:
    "/images/hero/live-dessert-snack-catering-cancun-riviera-maya-weddings.webp",

  // ─────────────────────────────────────────────
  // DESSERTS & SNACKS — HOMEPAGE
  // ─────────────────────────────────────────────

  dessertCard:
    "/images/experiences/live-dessert-station-churros-gelato-cannolis-waffles-cancun-riviera-maya.webp",

  snackCard:
    "/images/experiences/live-snack-station-popcorn-esquites-ramen-marquesitas-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // DESSERTS PAGE — HERO
  // ─────────────────────────────────────────────

  dessertHero:
    "/images/desserts/dessert-collection-mini-churros-pancakes-waffles-gelato-cancun-riviera-maya.webp",

    
  // ─────────────────────────────────────────────
  // // SNACKS PAGE — HERO
  // ─────────────────────────────────────────────

  snackHero:
    "/images/snacks/snack-collection-popcorn-esquites-ramen-marquesitas-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // DESSERTS PAGE — INDIVIDUAL EXPERIENCES
  // ─────────────────────────────────────────────

  dessertMiniChurros:
    "/images/desserts/mini-churros-cinnamon-sugar-dessert-cancun-riviera-maya.webp",

  dessertMiniPancakes:
    "/images/desserts/mini-pancakes-fruit-toppings-dessert-cancun-riviera-maya.webp",

  dessertMiniWaffles:
    "/images/desserts/mini-waffles-fruit-toppings-dessert-cancun-riviera-maya.webp",

  dessertMiniDonuts:
    "/images/desserts/mini-donuts-gelato-toppings-dessert-cancun-riviera-maya.webp",

  dessertGelatoSorbet:
    "/images/desserts/gelato-sorbet-cones-cups-dessert-cancun-riviera-maya.webp",

  dessertRolledIceCream:
    "/images/desserts/rolled-ice-cream-fresh-toppings-cancun-riviera-maya.webp",

  dessertPopsicles:
    "/images/desserts/mexican-fruit-paletas-popsicles-cancun-riviera-maya.webp",

  dessertCannoli:
    "/images/desserts/freshly-stuffed-cannoli-dessert-cancun-riviera-maya.webp",

  dessertConchas:
    "/images/desserts/mexican-conchas-dessert-cancun-riviera-maya.webp",

  dessertSmores:
    "/images/desserts/smores-bar-chocolate-marshmallows-cancun-riviera-maya.webp",

  dessertChocolateFountain:
    "/images/desserts/chocolate-fountain-dessert-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // SNACKS — INDIVIDUAL EXPERIENCES
  // ─────────────────────────────────────────────

  menuFreshPopcorn:
    "/images/snacks/fresh-popcorn-event-catering-cancun-riviera-maya.webp",

  regionalEsquites:
    "/images/snacks/esquites-mexican-street-food-cancun-riviera-maya.webp",

  menuPremiumRamen:
    "/images/snacks/premium-ramen-late-night-cancun-riviera-maya.webp",

  menuMarquesitas:
    "/images/snacks/yucatan-marquesitas-queso-de-bola-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // WEDDINGS / EVENTS
  // ─────────────────────────────────────────────

  weddingFeature:
    "/images/experiences/destination-wedding-dessert-station-cancun-riviera-maya.webp",

  audienceWeddings:
    "/images/audiences/wedding-audience-black-dessert-station-cancun-riviera-maya.webp",

  audienceCelebrations:
    "/images/audiences/quinceanera-wood-booth-hacienda-cancun-riviera-maya.webp",

  audienceCorporate:
    "/images/audiences/live-corporate-hospitality-gelato-cart-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // BOOTH STYLES
  // ─────────────────────────────────────────────

  boothWhite:
    "/images/booths/booth-collection-white-cancun-riviera-maya.webp",

  boothBlack:
    "/images/booths/booth-collection-black-cancun-riviera-maya.webp",

  boothWood:
    "/images/booths/booth-collection-wood-cancun-riviera-maya.webp",

  boothCollectionAll:
    "/images/booths/booth-collection-black-white-wood-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // THE EXPERIENCE / PROCESS
  // ─────────────────────────────────────────────

  processExperience:
    "/images/process/process-experience.webp",

  // ─────────────────────────────────────────────
  // REGIONAL FAVORITES
  // ─────────────────────────────────────────────

  regionalFeature:
    "/images/regional-favorites/regional-feature-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // GALLERY PREVIEW — SIGNATURE FAVORITES
  // ─────────────────────────────────────────────

  galleryChurros:
    "/images/gallery/gallery-churros-cancun-riviera-maya.webp",

  galleryGelato:
    "/images/gallery/gallery-gelato-sorbets-cancun-riviera-maya.webp",

  galleryCannolis:
    "/images/gallery/gallery-cannolis-cancun-riviera-maya.webp",

  galleryRolledIceCream:
    "/images/gallery/gallery-rolled-ice-cream-cancun-riviera-maya.webp",

  galleryMarquesitas:
    "/images/gallery/gallery-marquesitas-cancun-riviera-maya.webp",

  // ─────────────────────────────────────────────
  // ABOUT — OUR STORY
  // ─────────────────────────────────────────────

  aboutFoundersCart2016:
    "/images/about/founders-street-cart-2016.webp",

  aboutFirstWedding:
    "/images/about/first-wedding-churro-station.webp",

  aboutMenuExpansion:
    "/images/about/oh-my-desserts-menu-expansion.webp",

  aboutFoundersPortrait:
    "/images/about/dona-emy-don-javi-founders.webp",

  aboutCynthiaPortrait:
    "/images/about/cynthia-oh-my-desserts.webp",

  // ─────────────────────────────────────────────
  // UMBRELLA COLLECTION
  // ─────────────────────────────────────────────

  umbrellaIvory: "/images/booths/umbrellas/ivory.webp",
  umbrellaSand: "/images/booths/umbrellas/sand.webp",
  umbrellaDustyRose: "/images/booths/umbrellas/dusty-rose.webp",
  umbrellaTerracotta: "/images/booths/umbrellas/terracotta.webp",
  umbrellaSage: "/images/booths/umbrellas/sage.webp",
  umbrellaNavy: "/images/booths/umbrellas/navy.webp",
  umbrellaBlack: "/images/booths/umbrellas/black.webp",
} as const;