// Single source of truth for all owner details and placeholders.
// Update this file and the whole site reflects the change.

// Vite's base ("/" in dev, "./" in this build) keeps every asset working
// whether the site is served from a domain root or a GitHub Pages sub-path.
const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;

export const siteConfig = {
  brandName: "Surya Tasty Catering",
  shortBrand: "STC",
  founderName: "[FOUNDER_NAME]",
  founderTitle: "Founder & Owner, Surya Tasty Catering",
  serviceRegion: "[CITY / REGION SERVED]",
  yearsOfExperience: "[X]+ Years",
  primaryPhone: "+91 99949 77825",
  secondaryPhone: "+91 81225 75551",
  whatsappNumber: "919994977825",
  whatsappMessage:
    "Hi Surya Tasty Catering! I'm planning an event and would love to discuss your catering menu. Could you please share more details?",
  email: "suryatastycatering@gmail.com",
  founderPhoto: asset("founder.jpg"),
  eventPhotos: Array.from({ length: 6 }, (_, i) => asset(`event-${i + 1}.jpg`)),
  // Food & event photography, stored locally in public/assets (permanent + fast).
  heroImage: asset("hero.jpg"),
  heroImageWebp: asset("hero.webp"),
  foodPhotos: {
    thali: asset("hero.jpg"),
    idli: asset("food-idli.jpg"),
    sweets: asset("food-sweets.jpg"),
    dosa: asset("food-dosa.jpg"),
    spread: asset("food-spread.jpg"),
  },
};

export const telPrimary = "tel:+919994977825";
export const telSecondary = "tel:+918122575551";
export const whatsappBase = `https://wa.me/${siteConfig.whatsappNumber}`;
export const mailtoEmail = `mailto:${siteConfig.email}`;
