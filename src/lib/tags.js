const MILLET_KEYWORDS = [
  "thinai",
  "kambu",
  "ragi",
  "sola",
  "solam",
  "navadhanya",
  "navadaniya",
  "aindharisi",
];

const LIVE_KIDS = new Set([
  "Pizza Uthappam",
  "Chocolate Fountain",
  "Kulfi",
  "Matka Kulfi",
  "Stick Kulfi",
  "Kulfi Roll Cutter",
  "Gola Ice",
  "Roller Ice Cream",
  "Special Ice Cream Kothu",
  "Hot Chocolate Ice Cream",
  "Special Jigarthanda",
  "Sweet Popcorn",
  "Butter Popcorn",
  "Pepper Popcorn",
  "Jelly",
  "Cake",
  "Wafer Biscuit",
  "Mixed Fruit Salad",
  "Imported Fruit Salad",
  "Fresh Fruits",
  "Mocktail",
  "Milk Shakes",
  "Real Fruit Milk Shakes",
  "Fresh Fruit Juice",
]);

const WEDDING_SIGNATURE = new Set([
  "Paneer Butter Masala",
  "Malai Kofta",
  "Navarathna Kuruma",
  "Kadai Paneer",
  "Special Jigarthanda",
  "Kulfi Roll Cutter",
  "Pizza Uthappam",
  "Chocolate Fountain",
  "Ghee Rice",
  "Bisi Bela Bath",
  "Vangi Bath",
  "Curd Rice",
  "Rasamalai",
  "Jamun",
  "Carrot Halwa",
  "Kothu Parotta",
  "Chilli Parotta",
]);

export function getTags(name, subCategory) {
  const tags = [];
  const n = name.toLowerCase();

  if (MILLET_KEYWORDS.some((keyword) => n.includes(keyword))) {
    tags.push("millet");
  }

  if (n.includes("veg mutton") || n.includes("veg chicken")) {
    tags.push("mock-meat");
  }

  if (LIVE_KIDS.has(name)) {
    tags.push("live-kids");
  }

  const isWeddingSignature =
    subCategory === "Biryani" ||
    tags.includes("mock-meat") ||
    WEDDING_SIGNATURE.has(name);

  if (isWeddingSignature) {
    tags.push("wedding-signature");
  }

  return tags;
}
