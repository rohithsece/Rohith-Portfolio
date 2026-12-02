// Composition geometry.
//
// Every constant here was measured off the supplied hero artwork rather than
// eyeballed, so the live page keeps the reference's proportions exactly:
//   ROHITH S ink box   x 3.31% .. 96.75%,  cap top 27.00%, baseline 80.22%
//   WELCOME strip     centred, y 20.44%
//   LEGEND chip       x 88.12%, y 26.78%, 10.38% x 4.22%
//   ARTIST chip       x  1.50%, y 68.78%, 15.00% x 3.67%
// The word is then fitted to whatever viewport it lands in without ever
// changing its own width : cap-height ratio.

import { TARGET_RATIO } from './type.js';

export const REF = {
  wordWidth: 0.9344,     // fraction of viewport width
  capHeight: 0.5320,     // fraction of viewport height
  vCentre: 0.5361,       // vertical centre of the cap box
  legend: { x: 0.8812, y: 0.2678, h: 0.0422 },
  artist: { x: 0.0150, y: 0.6878, h: 0.0367 },
  dotsBR: { x: 0.9844, y: 0.9500 },
  arrows: { left: 0.0181, right: 0.9750, top: 0.345, bottom: 0.625, count: 5 },
};

export function computeLayout(w, h) {
  const portrait = h / w > 1.05;
  const narrow = w < 760;

  // Side-by-side composition: reserve independent bounds for the glyph atlas
  // and the authentic portrait, including narrow phones.
  const mobile = w < 701;
  const capH = Math.min(w * (mobile ? .48 : .54) / TARGET_RATIO, h * .26);
  const wordW = capH * TARGET_RATIO;
  const cx = w * (mobile ? .29 : .32);
  const vCentre = h * (mobile ? .37 : .37);
  const capTop = vCentre - capH * .5;
  const baseline = vCentre + capH * .5;
  const word = {x: w * .05, y: capTop, w: wordW, h: capH, capH, baseline};
  const heroH = Math.min(h * .58, w * (mobile ? .36 : .32) * 1.139);
  const feet = h * (mobile ? .37 : .47) + heroH * .5;

  return {
    w,
    h,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    portrait,
    narrow,
    word,
    hero: { h: heroH, cx: w * .77, feet },
    // clear of the header band and clear of his head; it renders in front of
    // the typography, so it stays readable wherever it lands
    welcomeY: portrait ? (feet - heroH) - h * 0.075 : h * 0.175,
    legend: portrait
      ? { x: w * 0.955, y: capTop - h * 0.052, h: 20, alignRight: true }
      : { x: w * REF.legend.x, y: h * REF.legend.y,
          h: Math.max(18, h * REF.legend.h) },
    artist: portrait
      ? { x: w * 0.045, y: baseline + h * 0.055, h: 19 }
      : { x: w * REF.artist.x, y: h * REF.artist.y,
          h: Math.max(16, h * REF.artist.h) },
    ember: { x: 0.5, y: vCentre / h },
  };
}

/**
 * Place a clip so the SUBJECT (not the video rectangle) lands where we want.
 * The tracks baked into the manifest give the subject's box per frame, so a
 * figure can be anchored by his feet and held at a chosen height even though he
 * walks toward the camera and grows through the shot.
 */
export function fitSubject(track, frameAspect, opts) {
  const [x0, y0, x1, y1] = track;
  const subH = Math.max(y1 - y0, 1e-3);
  const subCX = (x0 + x1) * 0.5;

  const quadH = opts.height / subH;          // video height needed
  const quadW = quadH * frameAspect;

  const footY = opts.feet !== undefined ? opts.feet : opts.top + opts.height;
  return {
    x: opts.cx - quadW * subCX,
    y: footY - quadH * y1,
    w: quadW,
    h: quadH,
  };
}
