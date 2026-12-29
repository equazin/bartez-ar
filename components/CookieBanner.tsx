"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { cookie } from "../constants";
import { getConsentSnapshot, saveConsent, subscribeConsent, type ConsentChoice } from "../lib/consent";

/**
 * Aviso de cookies. Va en el layout raíz: la medición arranca activa y acá se puede rechazar, así que tiene que aparecer en
 * cualquier página de entrada (los anuncios llevan a /soluciones, /revendedores, etc., no a la portada).
 */
export function CookieBanner() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, () => "reject");

  const decide = (v: ConsentChoice) => {
    try {
      saveConsent(v);
    } catch {
      /* noop */
    }
  };

  if (consent || pathname.startsWith("/admin")) return null;

  return (
    <div className="fixed inset-x-3 bottom-20 z-[45] mx-auto max-w-[560px] rounded-2xl border border-white/10 bg-[#070a16] p-4 text-white shadow-2xl md:bottom-3 md:left-6 md:right-auto">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <p className="text-[13px] text-slate-300">{cookie.text}</p>
        <div className="flex flex-none gap-2">
          <button onClick={() => decide("reject")} className="rounded-full border border-white/25 px-4 py-2 text-[13px] font-medium transition-colors hover:border-white/50">
            {cookie.reject}
          </button>
          <button onClick={() => decide("accept")} className="rounded-full bg-brand px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-105">
            {cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
