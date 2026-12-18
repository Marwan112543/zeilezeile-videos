import {staticFile, delayRender, continueRender} from 'remotion';
export const AR = 'CairoZZ';
export const DE = 'NunitoZZ';
export const NAVY = '#0f1b2d', NAVY2 = '#1c3150', GOLD = '#e6b84a', CREAM = '#f6efe0';
const h = delayRender('fonts');
const defs: [string, string, string][] = [
  [AR, 'fonts/Cairo-600.ttf', '600'], [AR, 'fonts/Cairo-800.ttf', '800'], [DE, 'fonts/Nunito-800.ttf', '800'],
];
Promise.all(defs.map(([fam, file, w]) => new FontFace(fam, `url(${staticFile(file)})`, {weight: w}).load().then((f) => document.fonts.add(f))))
  .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
