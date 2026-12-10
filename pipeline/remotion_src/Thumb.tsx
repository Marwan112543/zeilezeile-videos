import React from "react";
import { AbsoluteFill } from "remotion";
import { FontFaces, C, Wordmark, cairo, nunito, Doctor, Patient } from "./brand";

export const Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, ${C.navy2} 0%, ${C.navy} 75%)` }}>
    <FontFaces />
    <div style={{ position: "absolute", top: 0, width: "100%", height: 24, display: "flex" }}>
      <div style={{ flex: 1, background: "#111" }} /><div style={{ flex: 1, background: "#dd0000" }} /><div style={{ flex: 1, background: "#ffce00" }} />
    </div>
    <div style={{ position: "absolute", left: 50, top: 60 }}><Wordmark size={46} /></div>
    <div style={{ position: "absolute", right: 40, top: 90 }}><Doctor size={290} /></div>
    <div style={{ position: "absolute", right: 150, top: 330 }}><Patient size={230} /></div>
    <div style={{ position: "absolute", left: 40, top: 160, width: 860, textAlign: "left" as const, direction: "rtl", fontFamily: cairo, fontWeight: 900, fontSize: 90, lineHeight: 1.3, color: C.gold }}>
      محادثة عند الطبيب<br />بالألماني
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 70, fontFamily: nunito, fontWeight: 800, fontSize: 120, color: C.cream }}>Beim Arzt</div>
    <div style={{ position: "absolute", left: 54, bottom: 40, direction: "rtl", fontFamily: cairo, fontWeight: 700, fontSize: 0, color: C.cream }} />
    <div style={{ position: "absolute", right: 50, bottom: 60, direction: "rtl", fontFamily: cairo, fontWeight: 700, fontSize: 40, color: C.navy, background: C.gold, padding: "4px 30px", borderRadius: 40 }}>B1 · DTZ</div>
  </AbsoluteFill>
);
