import type { Metadata } from "next";
import React from "react";
import GalleryProcess from "../components/GalleryProcess/GalleryProcess";
import "./page.scss";

export const metadata: Metadata = {
  title: "How We Work, from Brief to Handover | PGSF Architects",
  description:
    "How PGSF Architects takes a home project from first meeting through design, planning and construction to handover.",
  alternates: { canonical: "/process" },
};

type Props = {};

function process({}: Props) {
  return (
    <div className="containerMain">
      <GalleryProcess />
    </div>
  );
}

export default process;
