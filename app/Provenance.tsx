"use client";
import { useEffect } from "react";
import { captureVia } from "./provenance";

/** Mémorise le canal d'arrivée du visiteur dès la première page vue. */
export default function Provenance() {
  useEffect(() => { captureVia(); }, []);
  return null;
}
