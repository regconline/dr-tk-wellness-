import type { Metadata } from "next";
import { site, fullAddress } from "./site";

export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_ZA",
      type: "website",
      images: [{ url: image ?? "/og.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export function practiceSchema() {
  const physicianId = `${site.url}/#physician`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": physicianId,
        name: site.doctor,
        url: site.url,
        image: `${site.url}/images/dr-tk-tshwane.jpg`,
        medicalSpecialty: "PrimaryCare",
        email: site.email,
        telephone: site.phones.map((p) => p.tel),
        hasCredential: site.qualification,
        identifier: [
          { "@type": "PropertyValue", name: "HPCSA registration", value: site.registration.mp },
          { "@type": "PropertyValue", name: "Practice number", value: site.registration.pr },
        ],
        availableService: { "@type": "MedicalTherapy", name: "General practice consultations (online and walk-in)" },
      },
      ...site.locations.map((l) => ({
        "@type": "MedicalClinic",
        "@id": `${site.url}/#${l.id}`,
        name: l.name,
        url: `${site.url}/contact#${l.id}`,
        telephone: site.phones[0].tel,
        email: site.email,
        medicalSpecialty: "PrimaryCare",
        isAcceptingNewPatients: true,
        employee: { "@id": physicianId },
        address: {
          "@type": "PostalAddress",
          streetAddress: l.street,
          addressLocality: [l.area, l.city].filter(Boolean).join(", "),
          addressRegion: l.province,
          postalCode: l.postalCode,
          addressCountry: "ZA",
        },
        description: `General practice by ${site.doctor} at ${fullAddress(l)}.`,
      })),
    ],
  };
}
