import React from "react";
import { staticFile, delayRender, continueRender } from "remotion";
export const FONT = "CairoLocal";
const ranges: Record<string, string> = { arabic: "U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC", "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF", latin: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" };
const h = delayRender("fonts");
Promise.all(Object.keys(ranges).map((k) => new FontFace(FONT, `url(${staticFile(`fonts/cairo-${k}-wght-normal.woff2`)})`, { weight: "200 1000", unicodeRange: ranges[k] }).load().then((ff) => document.fonts.add(ff)))).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
export const C = { navy: "#0f1b2d", navy2: "#1c3150", gold: "#e6b84a", cream: "#f6efdc", green: "#4cc38a", red: "#e05a5a" };

export const Wordmark: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <div dir="ltr" style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, color: C.cream, letterSpacing: 1 }}>
    Zeile<span style={{ display: "inline-block", width: size * 0.2, height: size * 0.2, borderRadius: "50%", background: C.gold, margin: `0 ${size * 0.12}px`, verticalAlign: "middle" }} />Zeile
  </div>
);
export const FlagStripe: React.FC<{ h?: number }> = ({ h = 14 }) => (
  <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
    <div style={{ height: h, background: "#111" }} /><div style={{ height: h, background: "#d00" }} /><div style={{ height: h, background: "#ffce00" }} />
  </div>
);

export const Doctor: React.FC<{ size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="98" fill="#2a4a73" />
    <clipPath id="cd"><circle cx="100" cy="100" r="98" /></clipPath>
    <g clipPath="url(#cd)">
      <path d="M20 200 Q30 140 100 135 Q170 140 180 200Z" fill="#f4f7fb" />
      <path d="M85 138 L100 175 L115 138Z" fill="#2fa7a0" />
      <path d="M70 140 Q60 175 85 180 M130 140 Q140 175 115 180" stroke="#2c3e55" strokeWidth="5" fill="none" />
      <circle cx="85" cy="182" r="7" fill="#2c3e55" />
      <rect x="86" y="112" width="28" height="30" rx="8" fill="#e0a77c" />
      <ellipse cx="100" cy="88" rx="38" ry="44" fill="#e8b48a" />
      <path d="M60 80 Q58 40 100 42 Q142 40 140 80 Q130 58 100 58 Q70 58 60 80Z" fill="#3b2a20" />
      <circle cx="85" cy="90" r="4" fill="#2b2b2b" /><circle cx="115" cy="90" r="4" fill="#2b2b2b" />
      <circle cx="85" cy="90" r="13" fill="none" stroke="#2b2b2b" strokeWidth="3" /><circle cx="115" cy="90" r="13" fill="none" stroke="#2b2b2b" strokeWidth="3" /><path d="M98 90h4" stroke="#2b2b2b" strokeWidth="3" />
      <path d="M86 108 Q100 118 114 108" stroke="#8a4b3a" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  </svg>
);
export const Patient: React.FC<{ size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="98" fill="#6a3d5a" />
    <clipPath id="cp"><circle cx="100" cy="100" r="98" /></clipPath>
    <g clipPath="url(#cp)">
      <path d="M20 200 Q30 140 100 135 Q170 140 180 200Z" fill="#e6b84a" />
      <path d="M50 110 Q50 40 100 40 Q150 40 150 110 Q150 160 100 170 Q50 160 50 110Z" fill="#2fa7a0" />
      <ellipse cx="100" cy="95" rx="33" ry="40" fill="#e8b48a" />
      <path d="M67 80 Q70 55 100 54 Q130 55 133 80 Q115 66 100 66 Q85 66 67 80Z" fill="#2fa7a0" />
      <circle cx="87" cy="95" r="4" fill="#2b2b2b" /><circle cx="113" cy="95" r="4" fill="#2b2b2b" />
      <path d="M88 114 Q100 124 112 114" stroke="#8a4b3a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="78" cy="106" r="6" fill="#e58f86" opacity=".5" /><circle cx="122" cy="106" r="6" fill="#e58f86" opacity=".5" />
    </g>
  </svg>
);
