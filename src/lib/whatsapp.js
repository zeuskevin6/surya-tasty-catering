import { siteConfig } from "../config/siteConfig.js";

const EVENT_TYPES = [
  "Wedding",
  "Reception",
  "Engagement",
  "Housewarming",
  "Birthday",
  "Corporate",
  "Other",
];

function formatLine(label, value) {
  return `*${label}:* ${value || "—"}`;
}

// Single source for every wa.me link so each one carries a pre-filled message.
export function whatsappLink(message = siteConfig.whatsappMessage) {
  const text = message && message.trim() ? message : siteConfig.whatsappMessage;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

// groupedItems: [{ category, items: [{ name }] }]
export function buildMenuText({ eventDetails, groupedItems, totalCount }) {
  const lines = [];

  lines.push(`*${siteConfig.brandName.toUpperCase()} — EVENT MENU INQUIRY*`);
  lines.push("");

  lines.push("*Event Details*");
  lines.push(formatLine("Name", eventDetails.name));
  lines.push(formatLine("Event Type", eventDetails.eventType));
  lines.push(formatLine("Event Date", eventDetails.eventDate));
  lines.push(formatLine("Guest Count", eventDetails.guestCount));
  lines.push(formatLine("Location", eventDetails.location));
  lines.push("");

  lines.push(`*Selected Menu (${totalCount} dishes)*`);
  groupedItems.forEach(({ category, items }) => {
    lines.push("");
    lines.push(`*${category}*`);
    items.forEach(({ name }) => lines.push(`• ${name}`));
  });

  lines.push("");
  lines.push("*Custom / Special Requests*");
  lines.push(eventDetails.customRequests?.trim() || "—");

  lines.push("");
  lines.push("Sent via the STC Menu Builder");

  return lines.join("\n");
}

export function buildWhatsAppLink(payload) {
  return whatsappLink(buildMenuText(payload));
}

export function getEventTypes() {
  return EVENT_TYPES;
}
