export const restaurant = {
  name: "Tomlin's",
  tagline: "A small chophouse on Fort Street.",
  locationLabel: "Fort Street, Victoria",
  address: "614 Fort Street, Victoria, BC V8W 1G9",
  phone: "(250) 555-0142",
  email: "hello@tomlins-victoria.com",
  hours: [
    { days: "Tuesday – Thursday", time: "5:00 – 10:00 pm" },
    { days: "Friday – Saturday", time: "5:00 – 11:00 pm" },
    { days: "Sunday", time: "5:00 – 9:00 pm" },
    { days: "Monday", time: "Closed" },
  ],
  // Bar seating is first-come; the reservation flow only covers the dining room.
  maxPartySize: 10,
} as const;

export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export const menu: MenuItem[] = [
  {
    name: "Grilled octopus",
    description: "White beans, salsa verde, lemon",
    price: "$19",
  },
  {
    name: "Handmade tagliatelle",
    description: "Brown butter, sage, aged parmesan",
    price: "$24",
  },
  {
    name: "Roast chicken for two",
    description: "Pan jus, whatever's good at the market that week",
    price: "$46",
  },
  {
    name: "Dry-aged ribeye",
    description: "Bone marrow butter, hand-cut fries",
    price: "$52",
  },
  {
    name: "Seared duck breast",
    description: "Charred plum, bitter greens",
    price: "$34",
  },
  {
    name: "Burnt honey panna cotta",
    description: "Sea salt, torn mint",
    price: "$12",
  },
];
