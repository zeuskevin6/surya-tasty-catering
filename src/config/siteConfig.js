// Single source of truth for all owner details and placeholders.
// Update this file and the whole site reflects the change.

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
  founderPhoto: "/assets/founder.jpg",
  eventPhotos: [
    "/assets/event-1.jpg",
    "/assets/event-2.jpg",
    "/assets/event-3.jpg",
    "/assets/event-4.jpg",
    "/assets/event-5.jpg",
    "/assets/event-6.jpg",
  ],
  // Food & event photography, stored locally in public/assets (permanent + fast).
  heroImage: "/assets/hero.jpg",
  foodPhotos: {
    thali: "/assets/hero.jpg",
    idli: "/assets/food-idli.jpg",
    sweets: "/assets/food-sweets.jpg",
    dosa: "/assets/food-dosa.jpg",
    spread: "/assets/food-spread.jpg",
  },
};

export const telPrimary = "tel:+919994977825";
export const telSecondary = "tel:+918122575551";
export const whatsappBase = `https://wa.me/${siteConfig.whatsappNumber}`;
export const mailtoEmail = `mailto:${siteConfig.email}`;
