"use client";

import { useEffect } from "react";

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "aff_id", "click_id"];
export const UTM_STORE = "syntek-utm";

/* Saves UTM / affiliate params from the landing URL for this browser session,
   so they still reach the lead form after the visitor clicks around. Renders nothing. */
export default function UtmCapture() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const found: Record<string, string> = {};
      UTM_KEYS.forEach((k) => {
        const v = params.get(k);
        if (v) found[k] = v;
      });
      if (Object.keys(found).length) {
        const prev = JSON.parse(sessionStorage.getItem(UTM_STORE) || "{}");
        sessionStorage.setItem(UTM_STORE, JSON.stringify({ ...prev, ...found }));
      }
    } catch {}
  }, []);
  return null;
}
