"use client";

import { useEffect } from "react";
import { LEAD_RECIENTE_KEY, trackConversion } from "../../components/Analytics";

/** Cuánto vale la marca de "lead recién medido" que deja el formulario antes de mandar a /gracias. */
const VENTANA_MS = 2 * 60 * 1000;

/**
 * Dispara la conversión (GA4 + Ads + Meta) al cargar /gracias, salvo que el formulario que mandó acá ya la haya
 * medido: los formularios cuentan el lead antes de redirigir, y contarlo otra vez lo duplicaba.
 */
export function ConversionTracker() {
  useEffect(() => {
    try {
      const marca = Number(window.sessionStorage.getItem(LEAD_RECIENTE_KEY) ?? 0);
      if (marca && Date.now() - marca < VENTANA_MS) {
        window.sessionStorage.removeItem(LEAD_RECIENTE_KEY);
        return;
      }
    } catch {
      // Sin almacenamiento: se mide.
    }
    trackConversion("generate_lead", { value: 1, currency: "ARS", source: "web-form" });
  }, []);
  return null;
}
