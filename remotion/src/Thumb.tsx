import {AbsoluteFill} from 'remotion';
import {AR, DE, NAVY, NAVY2, GOLD, CREAM} from './theme';
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(135deg, ${NAVY}, ${NAVY2})`}}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 18, display: 'flex'}}>
      <div style={{flex: 1, background: '#000'}} /><div style={{flex: 1, background: '#dd0000'}} /><div style={{flex: 1, background: '#ffce00'}} />
    </div>
    <div style={{position: 'absolute', right: 70, top: 130, width: 380, height: 380, borderRadius: 190, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 210}}><svg width="260" height="260" viewBox="0 0 100 100"><g transform="rotate(-40 50 50)"><rect x="12" y="30" width="76" height="40" rx="20" fill="#f6efe0" /><path d="M50 30 H68 A20 20 0 0 1 68 70 H50Z" fill="#0f1b2d" /></g></svg></div>
    <div dir="rtl" style={{position: 'absolute', right: 520, left: 60, top: 90, fontFamily: AR, fontWeight: 800, fontSize: 96, lineHeight: 1.35, color: CREAM, textAlign: 'right'}}>
      محادثة في <span style={{color: GOLD}}>الصيدلية</span> بالألماني
    </div>
    <div style={{position: 'absolute', left: 60, top: 500, fontFamily: DE, fontWeight: 800, fontSize: 104, color: GOLD}}>In der Apotheke</div>
    <div dir="rtl" style={{position: 'absolute', left: 60, top: 625, fontFamily: AR, fontWeight: 600, fontSize: 44, color: CREAM}}>جمل مهمة للعرب في ألمانيا – B1</div>
    <div style={{position: 'absolute', right: 60, bottom: 30, fontFamily: DE, fontWeight: 800, fontSize: 48, color: GOLD}}>Zeile•Zeile</div>
  </AbsoluteFill>
);
