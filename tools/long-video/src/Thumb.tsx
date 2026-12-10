import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT, Wordmark, FlagStripe, Doctor, Patient } from "./theme";
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 60% 40%, ${C.navy2}, ${C.navy})`, fontFamily: FONT }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}><FlagStripe h={14} /></div>
    <div style={{ position: "absolute", left: 50, top: 80 }}><Wordmark size={54} /></div>
    <div dir="rtl" style={{ position: "absolute", right: 50, top: 90, width: 820, textAlign: "right", fontSize: 92, fontWeight: 800, color: C.cream, lineHeight: 1.2, direction: "rtl" }}>
      محادثة عند <span style={{ color: C.gold }}>الطبيب</span><br />بالألماني
    </div>
    <div dir="ltr" style={{ position: "absolute", right: 50, bottom: 50, width: 760, textAlign: "right", fontSize: 140, fontWeight: 800, color: C.gold }}>Beim Arzt</div>
    <div style={{ position: "absolute", left: 40, top: 220 }}><Doctor size={330} /></div>
    <div style={{ position: "absolute", left: 250, top: 380 }}><Patient size={280} /></div>
    <div dir="rtl" style={{ position: "absolute", left: 50, bottom: 50, fontSize: 44, fontWeight: 700, color: C.cream, background: "rgba(230,184,74,.18)", border: `3px solid ${C.gold}`, borderRadius: 16, padding: "4px 24px" }}>B1 · DTZ</div>
  </AbsoluteFill>
);
