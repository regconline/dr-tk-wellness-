/**
 * Practice details — edit this file to update contact info, locations and hours.
 * Everything on the site (header, footer, contact page, structured data) reads from here.
 */

export type OpeningHours = { days: string; hours: string }[] | null;

export type Location = {
  id: string;
  name: string;
  shortName: string;
  street: string;
  area: string;
  city?: string;
  postalCode?: string;
  province: string;
  /** Query used for the Google Maps embed and directions link */
  mapQuery: string;
  /** Set to null until hours are confirmed — the site will show "confirm by phone" instead */
  hours: OpeningHours;
  note?: string;
};

export const site = {
  name: "Dr TK Tshwane – Wellness Hub",
  shortName: "Wellness Hub",
  doctor: "Dr TK Tshwane",
  tagline: "where health meets creativity",
  headline: "Your Health. Our Priority.",
  qualification: "MBChB (SMU)",
  registration: { mp: "MP1001647", pr: "PR1299298" },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dr-tk-wellness.vercel.app",
  email: "drtkwellnesshubmed@gmail.com",
  phones: [
    { label: "Call / WhatsApp", display: "+27 61 459 9227", tel: "+27614599227", whatsapp: true },
    { label: "Call", display: "+27 73 858 7282", tel: "+27738587282", whatsapp: false },
  ],
  whatsapp: {
    number: "27614599227",
    defaultMessage:
      "Hello Wellness Hub, I would like to make an enquiry / request an appointment with Dr TK Tshwane.",
  },
  locations: [
    {
      id: "villieria",
      name: "Wellness Hub – Villieria",
      shortName: "Villieria",
      street: "484 Frates Road",
      area: "Villieria",
      city: "Pretoria",
      postalCode: "0186",
      province: "Gauteng",
      mapQuery: "484 Frates Road, Villieria, Pretoria, 0186",
      hours: null,
    },
    {
      id: "vlakfontein",
      name: "Wellness Hub – Vlakfontein",
      shortName: "Vlakfontein",
      street: "411 Busy Corner",
      area: "Vlakfontein",
      province: "Gauteng",
      mapQuery: "411 Busy Corner, Vlakfontein, Gauteng",
      hours: null,
    },
  ] as Location[],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/book", label: "Book Now" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function whatsappLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function mapsEmbed(q: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
}

export function mapsDirections(q: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}

export function fullAddress(l: Location) {
  return [l.street, l.area, l.city, l.postalCode].filter(Boolean).join(", ");
}
