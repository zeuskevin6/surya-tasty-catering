// Single source of truth for all owner details and placeholders.
// Update this file and the whole site reflects the change.

// Vite's base ("/" in dev, "./" in this build) keeps every asset working
// whether the site is served from a domain root or a GitHub Pages sub-path.
const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;

export const siteConfig = {
  brandName: "Surya Tasty Catering",
  shortBrand: "STC",
  founderName: "C.K. Buvaneshraj",
  founderTitle: "Founder & Owner, Surya Tasty Catering",
  serviceRegion: "Coimbatore",
  yearsOfExperience: "[X]+ Years",
  // Calls go to the kitchen line; WhatsApp enquiries go to the owner line.
  phoneNumber: "918122575551",
  primaryPhone: "+91 81225 75551",
  whatsappNumber: "919994977825",
  whatsappDisplay: "+91 99949 77825",
  whatsappMessage:
    "Hi Surya Tasty Catering! I'm planning an event and would love to discuss your catering menu. Could you please share more details?",
  email: "puvanesrajpuvanesvar@gmail.com",
  address: {
    line1: "25A, Kavetti Naidu Layout, 1st Street",
    line2: "Udayampalayam Main Road, Sowripalayam",
    city: "Coimbatore",
    postalCode: "641 028",
    region: "Tamil Nadu",
    country: "IN",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Surya%20Tasty%20Catering%2C%2025A%20Kavetti%20Naidu%20Layout%2C%20Udayampalayam%20Main%20Road%2C%20Sowripalayam%2C%20Coimbatore%20641028",
  founderPhoto: asset("founder.jpg"),
  eventPhotos: Array.from({ length: 6 }, (_, i) => asset(`event-${i + 1}.jpg`)),
  // Food & event photography, stored locally in public/assets (permanent + fast).
  heroImage: asset("hero.jpg"),
  heroImageWebp: asset("hero.webp"),
  heroImageMedium: asset("hero-1200.webp"),
  heroImageSmall: asset("hero-800.webp"),
  foodPhotos: {
    thali: asset("hero.jpg"),
    idli: asset("food-idli.jpg"),
    sweets: asset("food-sweets.jpg"),
    dosa: asset("food-dosa.jpg"),
    spread: asset("food-spread.jpg"),
  },
};

export const addressLines = [
  siteConfig.address.line1,
  siteConfig.address.line2,
  `${siteConfig.address.city} ${siteConfig.address.postalCode}`,
];

export const telPrimary = `tel:+${siteConfig.phoneNumber}`;
export const whatsappBase = `https://wa.me/${siteConfig.whatsappNumber}`;
export const mailtoEmail = `mailto:${siteConfig.email}`;
