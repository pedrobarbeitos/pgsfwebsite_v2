import type { Metadata } from "next";
import React from "react";
import Gallery from "./components/GalleryWorks/Gallery";
import "./page.scss";
import { siteUrl } from "./lib/site";

const businessData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "PGSF Architects",
  url: siteUrl,
  image: `${siteUrl}/B05.jpg`,
  description:
    "Architects for home renovations, house extensions and loft conversions in London.",
  email: "pedro@pgsfarchitects.co.uk",
  telephone: "+447787416800",
  address: {
    "@type": "PostalAddress",
    streetAddress: "81 Shirland Road",
    addressLocality: "London",
    postalCode: "W9 2EL",
    addressCountry: "GB",
  },
  areaServed: "London",
};

export const metadata: Metadata = {
  title: "PGSF Architects | Residential Architects in London",
  description:
    "London architects for home renovations, house extensions and loft conversions. See recent residential work by PGSF Architects.",
  alternates: { canonical: "/" },
};

type Props = {};

function work({}: Props) {
  return (
    <div className="containerMain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />
      <Gallery />
    </div>
  );
}

export default work;
