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
  // Authentic South Indian food photography (Unsplash) for the hero.
  heroImage:
    "https://images.unsplash.com/photo-1789993494828-735441249a30?auto=format&fit=crop&w=1800&q=80",
};

export const telPrimary = "tel:+919994977825";
export const telSecondary = "tel:+918122575551";
export const whatsappBase = `https://wa.me/${siteConfig.whatsappNumber}`;
export const mailtoEmail = `mailto:${siteConfig.email}`;
