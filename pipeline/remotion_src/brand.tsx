import React from "react";
import { staticFile } from "remotion";

export const cairo = "Cairo, sans-serif";
export const nunito = "Nunito, sans-serif";
const FACES: [string, number, string][] = [
  ["Cairo", 500, "Cairo-500-8bd8e2.woff2"],
  ["Cairo", 700, "Cairo-700-23a9b2.woff2"],
  ["Cairo", 900, "Cairo-900-171b89.woff2"],
  ["Nunito", 600, "Nunito-600-9be183.woff2"],
  ["Nunito", 700, "Nunito-700-2cc487.woff2"],
  ["Nunito", 800, "Nunito-800-ee0c70.woff2"],
];
export const FontFaces: React.FC = () => (
  <style>
    {FACES.map(([f, w, file]) => `@font-face{font-family:'${f}';font-weight:${w};src:url('${staticFile("fonts/" + file)}') format('woff2');}`).join(" ")}
  </style>
);

export const C = {
  navy: "#0f1b2d",
  navy2: "#1c3150",
  gold: "#e6b84a",
  cream: "#f6efdc",
  green: "#3ecf8e",
  red: "#e05a5a",
};

export const Wordmark: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <div style={{ fontFamily: nunito, fontWeight: 800, fontSize: size, color: C.cream, letterSpacing: 1, display: "flex", alignItems: "center", gap: size * 0.3 }}>
    <span>Zeile</span>
    <span style={{ color: C.gold }}>•</span>
    <span>Zeile</span>
  </div>
);

export const FlagStripe: React.FC<{ h?: number }> = ({ h = 14 }) => (
  <div style={{ width: "100%", height: h * 3, display: "flex", flexDirection: "column" }}>
    <div style={{ flex: 1, background: "#111" }} />
    <div style={{ flex: 1, background: "#dd0000" }} />
    <div style={{ flex: 1, background: "#ffce00" }} />
  </div>
);

export const Doctor: React.FC<{ talk?: number; size?: number }> = ({ talk = 0, size = 220 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ transform: `scale(${1 + talk * 0.04})`, transformOrigin: "50% 90%" }}>
    <circle cx="100" cy="100" r="98" fill="#2a4a78" />
    <path d="M20 190 Q30 140 100 135 Q170 140 180 190 Z" fill="#fff" />
    <path d="M85 138 L100 168 L115 138 Z" fill="#9ec9f0" />
    <path d="M70 140 Q60 175 85 180 M130 140 Q140 175 115 180" stroke="#333" strokeWidth="5" fill="none" />
    <circle cx="85" cy="182" r="7" fill="#aaa" />
    <rect x="88" y="115" width="24" height="25" fill="#e8b48f" />
    <ellipse cx="100" cy="88" rx="36" ry="42" fill="#f0c4a0" />
    <path d="M62 82 Q62 40 100 42 Q140 40 138 82 Q125 60 100 62 Q75 60 62 82 Z" fill="#3b2a20" />
    <circle cx="86" cy="90" r="4.5" fill="#222" />
    <circle cx="114" cy="90" r="4.5" fill="#222" />
    <path d="M72 78 L98 78 M102 78 L128 78" stroke="#3b2a20" strokeWidth="4" />
    <ellipse cx="100" cy="116" rx={10 + talk * 3} ry={3 + talk * 6} fill="#8a3a3a" />
    <circle cx="100" cy="102" r="3" fill="#d89a78" />
  </svg>
);

export const Patient: React.FC<{ talk?: number; size?: number }> = ({ talk = 0, size = 220 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ transform: `scale(${1 + talk * 0.04})`, transformOrigin: "50% 90%" }}>
    <circle cx="100" cy="100" r="98" fill="#7a3d5c" />
    <path d="M20 190 Q30 140 100 135 Q170 140 180 190 Z" fill="#e6b84a" />
    <rect x="88" y="115" width="24" height="25" fill="#e8b48f" />
    <path d="M55 95 Q50 40 100 38 Q150 40 145 95 Q150 140 135 150 L65 150 Q50 140 55 95 Z" fill="#4a2c20" />
    <ellipse cx="100" cy="92" rx="35" ry="42" fill="#f0c4a0" />
    <path d="M66 80 Q80 52 100 54 Q124 52 134 80 Q115 66 100 68 Q82 66 66 80 Z" fill="#4a2c20" />
    <circle cx="86" cy="92" r="4.5" fill="#222" />
    <circle cx="114" cy="92" r="4.5" fill="#222" />
    <path d="M78 82 Q86 78 94 82 M106 82 Q114 78 122 82" stroke="#4a2c20" strokeWidth="3" fill="none" />
    <ellipse cx="100" cy="118" rx={9 + talk * 3} ry={3 + talk * 6} fill="#a04a55" />
    <circle cx="100" cy="104" r="3" fill="#d89a78" />
  </svg>
);
