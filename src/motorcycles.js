export const motorcycles = [
  {
    id: "cbr650r",
    name: "CBR650R",
    category: "Sport",
    type: "Sport",
    tagline: "Own every corner.",
    description:
      "A sharp, road-focused silhouette made for riders who love the long way home.",
    number: "01",
    color: "coral",
    badge: "SPORT DNA",
  },
  {
    id: "africa-twin",
    name: "Africa Twin",
    category: "Adventure",
    type: "Adventure",
    tagline: "Beyond the expected.",
    description:
      "An adventure-ready stance for open horizons, changing roads, and stories worth telling.",
    number: "02",
    color: "sand",
    badge: "GO FURTHER",
  },
  {
    id: "rebel-500",
    name: "Rebel 500",
    category: "Cruiser",
    type: "Cruiser",
    tagline: "Make it your own.",
    description:
      "A low-slung, stripped-back cruiser with room for your own kind of ride.",
    number: "03",
    color: "slate",
    badge: "URBAN SOUL",
  },
  {
    id: "cb1000-hornet",
    name: "CB1000 Hornet",
    category: "Street",
    type: "Street",
    tagline: "Unleash the everyday.",
    description:
      "A muscular street profile that brings a little more attitude to the daily route.",
    number: "04",
    color: "lime",
    badge: "STREET READY",
  },
  {
    id: "nx500",
    name: "NX500",
    category: "Adventure",
    type: "Adventure",
    tagline: "Take the side road.",
    description:
      "An all-round adventure look for commutes that might take the scenic route.",
    number: "05",
    color: "blue",
    badge: "ALL ROUTES",
  },
  {
    id: "rebel-1100",
    name: "Rebel 1100",
    category: "Cruiser",
    type: "Cruiser",
    tagline: "Ride on your terms.",
    description:
      "A modern cruiser attitude built around relaxed lines and personal expression.",
    number: "06",
    color: "orange",
    badge: "OWN THE ROAD",
  },
];

export const categories = [
  "All bikes",
  "Sport",
  "Street",
  "Adventure",
  "Cruiser",
];

export function filterMotorcycles(items, category) {
  if (category === "All bikes") return items;
  return items.filter((bike) => bike.category === category);
}
