import React from "react";

const s = { display: "block", width: "70%", height: "70%" };

export function IconStock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M4 7h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M4 7V5a2 2 0 012-2h12a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function IconCart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M6 6h15l-1.5 9H7.5L6 6z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.5" fill="currentColor" />
      <circle cx="18" cy="20" r="1.5" fill="currentColor" />
      <path d="M6 6L5 3H2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function IconLedger() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M7 3h10v18H7V3z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M10 7h4M10 11h4M10 15h3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M4 20v-1a4 4 0 014-4h2a4 4 0 014 4v1" stroke="currentColor" strokeWidth="1.75" />
      <path d="M16 11a3 3 0 100-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M20 20v-1a3 3 0 00-2-2.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M4 20V4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M4 20h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M8 16l3-5 3 3 4-7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M12 3l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M13 2L4 14h7l-1 8 9-14h-7l1-6z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}

export function IconGlobe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 12h18M12 3a14 14 0 000 18M12 3a14 14 0 010 18" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function IconTrend() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M4 18V6M8 18v-5M12 18V9M16 18v-3M20 18V4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function IconStar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path
        d="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.7L12 16.9 6.8 18.9l1-5.7L3.6 9.1l5.8-.8L12 3z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCrown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path
        d="M4 10l4-5 4 3 4-3 4 5v9H4v-9z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M4 19h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg viewBox="0 0 20 20" fill="none" style={{ width: 18, height: 18, flexShrink: 0 }} aria-hidden>
      <circle cx="10" cy="10" r="9" fill="rgba(16,185,129,0.15)" />
      <path d="M6 10l2.5 2.5L14 7" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }} aria-hidden>
      <path d="M8 5v14l11-7-11-7z" />
    </svg>
  );
}

export function IconArrowRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" style={{ width: 16, height: 16 }} aria-hidden>
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ürün kartı — barkod / SKU */
export function IconProductAdd() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M5 7h14v12H5V7z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M5 7V5a1 1 0 011-1h12a1 1 0 011 1v2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 11v6M9 14h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/** Depo / raf */
export function IconWarehouse() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M3 10l9-6 9 6v10a1 1 0 01-1 1H4a1 1 0 01-1-1V10z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M9 21V12h6v9" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M8 15h2M14 15h2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/** Depoya miktar yerleştirme */
export function IconStockIn() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M12 3v18M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 14h14v6a1 1 0 01-1 1H6a1 1 0 01-1-1v-6z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M9 17h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/** Liste / envanter görünümü */
export function IconInventoryList() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M8 6h13M8 12h13M8 18h13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Cariye satış / çıkış */
export function IconCariOut() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M14 3h5v5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 14L19 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M5 21h8a2 2 0 002-2v-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M4 20v-1a3 3 0 013-3h2" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

/** Kâr eğrisi */
export function IconProfitTl() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M4 18V6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M4 18h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M7 14l3-3 3 2 4-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="7" r="2" fill="currentColor" />
    </svg>
  );
}

/** Hero: küçük şimşek */
export function IconLightningSm() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M13 2L4 14h7l-1 8 9-14h-7l1-6z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}

/** Hero: küçük kalkan */
export function IconShieldSm() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M12 3l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V7l8-4z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}

/** Hero: küçük küre */
export function IconCloudSm() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={s} aria-hidden>
      <path d="M7 18h10a4 4 0 000-8 5 5 0 00-9.7-1.5A3.5 3.5 0 007 18z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}

const faqS = { display: "block", width: "56%", height: "56%" };

/** SSS — mavi kutu içi beyaz çizgi ikonlar */
export function IconFaqRocket() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={faqS} aria-hidden>
      <path
        d="M12 3c2 4 3 7 3 10a3 3 0 11-6 0c0-3 1-6 3-10z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 15l-2 5M15 15l2 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="10" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function IconFaqMobile() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={faqS} aria-hidden>
      <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 6h4M12 19h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconFaqCard() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={faqS} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 10h18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 15h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconFaqSync() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={faqS} aria-hidden>
      <path
        d="M5 9a7 7 0 0112-3l2-2v6h-6l2.5-2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 15a7 7 0 01-12 3l-2 2v-6h6l-2.5 2.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const contactS = { display: "block", width: "20px", height: "20px", flexShrink: 0 };

export function IconContactPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={contactS} aria-hidden>
      <path
        d="M6.5 4h3l1.5 4-2 1.5c1.2 2.8 3.2 4.8 6 6l1.5-2 4 1.5v3c0 .8-.6 1.5-1.4 1.6-8.5 1-15.6-6-14.6-14.6.1-.8.8-1.4 1.6-1.4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconContactMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={contactS} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconContactMap() {
  return (
    <svg viewBox="0 0 24 24" fill="none" style={contactS} aria-hidden>
      <path
        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
