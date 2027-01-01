import type { Metadata } from "next";
import React from "react";
import GalleryStudio from "../components/GalleryStudio/GalleryStudio";
import "./page.scss";

export const metadata: Metadata = {
  title: "Our Studio and Services | PGSF Architects, London",
  description:
    "Meet PGSF Architects, a West London practice designing home renovations, house extensions and loft conversions.",
  alternates: { canonical: "/studio" },
};

type Props = {};

function studio({}: Props) {
  return (
    <div className="containerMain">
      <GalleryStudio />
    </div>
  );
}

export default studio;
