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
  // Authentic South Indian food photography (Unsplash).
  heroImage:
    "https://images.unsplash.com/photo-1789993494828-735441249a30?auto=format&fit=crop&w=1800&q=80",
  foodPhotos: {
    thali:
      "https://images.unsplash.com/photo-1789993494828-735441249a30?auto=format&fit=crop&w=1200&q=80",
    idli: "https://images.unsplash.com/photo-1741376509166-cbd74b608f5a?auto=format&fit=crop&w=1200&q=80",
    sweets:
      "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=1200&q=80",
    dosa: "https://images.unsplash.com/photo-1743615467204-8fdaa85ff2db?auto=format&fit=crop&w=1200&q=80",
    spread:
      "https://images.unsplash.com/photo-1787024231387-edccb8c44700?auto=format&fit=crop&w=1200&q=80",
  },
};

export const telPrimary = "tel:+919994977825";
export const telSecondary = "tel:+918122575551";
export const whatsappBase = `https://wa.me/${siteConfig.whatsappNumber}`;
export const mailtoEmail = `mailto:${siteConfig.email}`;
