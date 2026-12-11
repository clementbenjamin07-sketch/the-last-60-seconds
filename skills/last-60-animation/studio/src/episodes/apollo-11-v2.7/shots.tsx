import React from 'react';
import {
  ShotProps, Hero, LOOKS, poseAt, kf, clamp, lerp, easeOut, easeInOut, camT, rnd, Glow, Dust, FONT,
} from '../../engine';

// Apollo 11 v2.8 — rhythm rebalance of v2.7 (same slug/composition id, same 158 words at the same
// times, 60.88 s, end f:1826, am_michael 0.9 — no re-record, no re-mix). 18 shots -> 14:
// four merges joined by camera moves (alarm S5+6, dust S11+12, Archivist S13+14, landing
// S16+17), internal event chains in the long holds (S8, S18), softened dip joins at beat
// boundaries (engine dipIn/dipOut; hard cuts kept only at the alarm f416 and contact f1429),
// the Archivist given physical business, and in-scene text trimmed to what the narration does
// not already say. Captions are key phrases, changing inside merged/long shots on word
// boundaries (caption segments in episode.json). Sunglasses kept; S13 face accepted as-is.
// Each shot is a pure function of its own clock t (frames). No Math.random, no state.

const ARCHIVIST = LOOKS.archivist;

/** Opacity ramp between two frames of the shot clock. */
const fade = (t: number, a: number, b: number) => clamp((t - a) / Math.max(1, b - a));

const Archive: React.FC<{ t: number; id: string; end?: boolean; drift?: number }> = ({ t, id, end = false, drift = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#12343B" />
        <stop offset="52%" stopColor="#071018" />
        <stop offset="100%" stopColor="#10242A" />
      </linearGradient>
      <radialGradient id={`${id}glow`}>
        <stop offset="0%" stopColor="#F4B860" stopOpacity="0.42" />
        <stop offset="100%" stopColor="#F4B860" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x="-500" y="-500" width="2080" height="2920" fill={`url(#${id}bg)`} />
    <circle cx="540" cy="880" r="620" fill={`url(#${id}glow)`} />
    {/* archive columns drift at two depths — parallax inside the Chronarium */}
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} transform={`translate(${drift * (i % 2 ? 0.5 : 1)} 0)`}>
        <rect x={70 + i * 132} y="170" width={i % 3 === 0 ? 8 : 3} height="1510" fill="#8FD9E8" opacity={i % 2 ? 0.1 : 0.2} />
        <rect x={92 + i * 132} y="170" width="2" height="1510" fill="#F4B860" opacity="0.08" />
      </g>
    ))}
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx="540" cy="900" r={300 + i * 170 + Math.sin(t / 40 + i) * 5} fill="none" stroke="#F4B860" strokeWidth="2" opacity={0.08 - i * 0.012} />
    ))}
    <path d="M -200 1680 L 540 1450 L 1280 1680 L 1280 2200 L -200 2200 Z" fill="#050C11" opacity="0.8" />
    <path d="M -200 1680 L 540 1450 L 1280 1680" fill="none" stroke="#F4B860" strokeWidth="4" opacity="0.32" />
    <Dust t={t} seed={end ? 91 : 41} x0={60} y0={220} w={960} h={1260} n={54} o={0.5} />
    <Glow x={540} y={end ? 980 : 1160} r={520} o={end ? 0.2 : 0.34} />
  </g>
);

const Moon: React.FC<{ t: number; id: string; horizon?: number; mx?: number; my?: number }> = ({ t, id, horizon = 1180, mx = 830, my = 380 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#02050A" />
        <stop offset="70%" stopColor="#071018" />
        <stop offset="100%" stopColor="#12343B" />
      </linearGradient>
      <linearGradient id={`${id}ground`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#52606A" />
        <stop offset="24%" stopColor="#29343C" />
        <stop offset="100%" stopColor="#0B1117" />
      </linearGradient>
      <radialGradient id={`${id}moon`}>
        <stop offset="0%" stopColor="#F4E9D2" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#8FD9E8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x="-500" y="-500" width="2080" height="2920" fill={`url(#${id}sky)`} />
    {Array.from({ length: 70 }).map((_, i) => (
      <circle key={i} cx={rnd(11, i) * 1080} cy={rnd(12, i) * (horizon - 120)} r={0.8 + rnd(13, i) * 1.8} fill="#F4E9D2" opacity={0.25 + rnd(14, i) * 0.65} />
    ))}
    <circle cx={mx} cy={my} r="260" fill={`url(#${id}moon)`} />
    <circle cx={mx} cy={my} r="64" fill="#DCE8E7" opacity="0.8" />
    <circle cx={mx - 18} cy={my - 18} r="12" fill="#A9BFC3" opacity="0.55" />
    <circle cx={mx + 22} cy={my + 22} r="18" fill="#A9BFC3" opacity="0.45" />
    <path d={`M -200 ${horizon} Q 180 ${horizon - 80} 540 ${horizon - 18} Q 830 ${horizon + 22} 1280 ${horizon - 50} L 1280 2200 L -200 2200 Z`} fill={`url(#${id}ground)`} />
    <path d={`M -200 ${horizon} Q 180 ${horizon - 80} 540 ${horizon - 18} Q 830 ${horizon + 22} 1280 ${horizon - 50}`} fill="none" stroke="#8FD9E8" strokeWidth="3" opacity="0.3" />
    {Array.from({ length: 18 }).map((_, i) => {
      const x = rnd(21, i) * 1180 - 50;
      const y = horizon + 50 + rnd(22, i) * 640;
      const rx = 18 + rnd(23, i) * 80;
      return <ellipse key={i} cx={x} cy={y} rx={rx} ry={rx * (0.18 + rnd(24, i) * 0.12)} fill="#050A0F" opacity={0.2 + rnd(25, i) * 0.25} />;
    })}
    <Dust t={t} seed={31} x0={0} y0={horizon - 80} w={1080} h={700} n={24} o={0.16} />
  </g>
);

const Eagle: React.FC<{ x: number; y: number; s?: number; tilt?: number; t: number; flame?: number; landed?: boolean }> = ({ x, y, s = 1, tilt = 0, t, flame = 0, landed = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    {flame > 0 ? (
      <g opacity={flame}>
        <path d={`M -26 78 Q -48 ${150 + Math.sin(t * 2.3) * 18} 0 ${210 + Math.sin(t * 1.7) * 24} Q 48 ${150 + Math.cos(t * 2.1) * 18} 26 78 Z`} fill="#F4B860" opacity="0.85" />
        <path d={`M -14 78 Q -24 132 0 ${168 + Math.sin(t * 2.7) * 12} Q 24 132 14 78 Z`} fill="#F4E9D2" />
        <Glow x={0} y={140} r={130} o={0.55 * flame} />
      </g>
    ) : null}
    <ellipse cx="0" cy={landed ? 168 : 120} rx="150" ry="24" fill="#02050A" opacity={landed ? 0.5 : 0.18} />
    <path d="M -104 54 L -176 146 L -116 146 L -58 76 M 104 54 L 176 146 L 116 146 L 58 76" fill="none" stroke="#C8B98F" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -70 86 L -118 158 M 70 86 L 118 158" stroke="#8C7C5C" strokeWidth="8" strokeLinecap="round" />
    <ellipse cx="-124" cy="158" rx="38" ry="10" fill="#D8C48F" />
    <ellipse cx="124" cy="158" rx="38" ry="10" fill="#D8C48F" />
    <path d="M -92 -18 L -58 -92 L 58 -92 L 92 -18 L 76 72 L -76 72 Z" fill="#B89B58" stroke="#171A1D" strokeWidth="7" strokeLinejoin="round" />
    <path d="M -92 -18 L 92 -18 L 76 72 L -76 72 Z" fill="#6E5730" opacity="0.55" />
    <path d="M -58 -92 L -34 -158 L 34 -158 L 58 -92 Z" fill="#D8D0B8" stroke="#171A1D" strokeWidth="7" strokeLinejoin="round" />
    <path d="M -34 -158 L -20 -196 L 20 -196 L 34 -158 Z" fill="#9AA7A8" stroke="#171A1D" strokeWidth="6" />
    <path d="M -24 -150 L 24 -150 L 18 -124 L -18 -124 Z" fill="#071018" stroke="#8FD9E8" strokeWidth="4" />
    <path d="M -16 -144 L 14 -144" stroke="#8FD9E8" strokeWidth="3" opacity="0.8" />
    <rect x="-46" y="-8" width="92" height="42" rx="5" fill="#2B2F33" stroke="#D8C48F" strokeWidth="3" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-36 + i * 21} y="0" width="13" height="22" fill={i === 2 && Math.floor(t / 5) % 2 ? '#FF5A4A' : '#8FD9E8'} opacity="0.8" />)}
    <path d="M 58 -70 L 112 -108 M 58 -52 L 118 -74" stroke="#D8D0B8" strokeWidth="5" strokeLinecap="round" />
    <circle cx="112" cy="-108" r="10" fill="#8FD9E8" />
    <circle cx="118" cy="-74" r="8" fill="#F4B860" />
    <path d="M -28 76 L 0 104 L 28 76" fill="#2B2F33" stroke="#171A1D" strokeWidth="5" />
  </g>
);

/** Hand over the manual-control switch. pull=0: hovering, trembling (S4 — deciding);
 *  pull undefined: the pull itself (S7), hand travelling with the lever, snap glow at the end.
 *  No MANUAL CONTROL label: the narration says it. */
const HandSwitch: React.FC<{ t: number; pull?: number }> = ({ t, pull }) => {
  const pulling = pull === undefined;
  const p = pull ?? easeOut(clamp((t - 4) / 16));
  const tremble = pulling ? 0 : Math.sin(t * 1.9) * 3 + Math.sin(t * 3.7) * 1.5;
  const snap = pulling ? clamp(1 - Math.abs(t - 20) / 8) : 0;
  // glow pulses on "brain is fast" (t~72) and "fuel is not" (t~110) in the hovering shot
  const pulse = pulling ? 0 : Math.max(clamp(1 - Math.abs(t - 72) / 14), clamp(1 - Math.abs(t - 110) / 14));
  return (
    <g transform={camT(540, 980, kf(t, [[0, 1.08], [75, pulling ? 1.12 : 1.0]]))}>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#0B171D" />
      <Glow x={780} y={620} r={520} o={0.32 + pulse * 0.25} kind="cool" />
      <path d="M 120 1180 L 180 760 Q 200 660 330 640 L 620 600 L 690 840 L 420 930 L 380 1320 Z" fill="#12343B" stroke="#050C11" strokeWidth="12" />
      <g transform={`translate(${tremble + p * 26} ${tremble * 0.6 + p * 30})`}>
        <path d="M 600 690 Q 720 610 842 664 L 948 742 Q 996 786 964 832 L 912 884 Q 872 916 824 884 L 742 824 L 650 850 Z" fill="#E8D8BF" stroke="#050C11" strokeWidth="9" />
      </g>
      <rect x="360" y="980" width="520" height="250" rx="26" fill="#24383E" stroke="#8FD9E8" strokeWidth="5" />
      <circle cx="620" cy="1105" r="92" fill="#071018" stroke="#5F7A80" strokeWidth="12" />
      <g transform={`translate(620 1105) rotate(${lerp(-32, 28, p) + (pulling ? 0 : Math.sin(t * 2.3) * 1.6)})`}>
        <rect x="-18" y="-160" width="36" height="190" rx="18" fill="#D8D0B8" stroke="#050C11" strokeWidth="7" />
        <circle cx="0" cy="-164" r="42" fill="#F4B860" stroke="#050C11" strokeWidth="7" />
      </g>
      {snap > 0 ? <Glow x={660} y={960} r={300} o={0.5 * snap} /> : null}
    </g>
  );
};

/** Boulder field with depth: far rocks drift slower than near ones as the camera pushes (parallax). */
const Boulders: React.FC<{ t: number; drift?: number }> = ({ t, drift = 0 }) => (
  <g>
    <Moon t={t} id="s6" horizon={1030} mx={260} my={560} />
    {Array.from({ length: 15 }).map((_, i) => {
      const depth = 0.3 + rnd(64, i) * 0.7;
      const x = rnd(61, i) * 1080 + drift * depth;
      const y = 1110 + rnd(62, i) * 650;
      const r = 22 + rnd(63, i) * 74;
      return (
        <g key={i}>
          <ellipse cx={x + 20} cy={y + r * 0.35} rx={r * 1.3} ry={r * 0.32} fill="#02050A" opacity="0.45" />
          <path d={`M ${x - r} ${y} L ${x - r * 0.55} ${y - r * 0.8} L ${x + r * 0.2} ${y - r} L ${x + r} ${y - r * 0.2} L ${x + r * 0.7} ${y + r * 0.45} Z`} fill={i % 2 ? '#3B464D' : '#4A555B'} stroke="#11181D" strokeWidth="4" />
        </g>
      );
    })}
    <g opacity="0.16" transform={`translate(${540 + Math.sin(t / 20) * 40} 1062) scale(1.9 0.32)`}>
      <Eagle x={0} y={0} s={0.8} t={t} />
    </g>
  </g>
);

/** Guidance console: "1202" lights on its word (t=38), then "1201" (t=62); both stay lit so
 *  each code holds readable. No PROGRAM ALARM label — the alarm tone and codes carry it. */
const AlarmCodes: React.FC<{ t: number }> = ({ t }) => {
  const first = t >= 38;
  const second = t >= 62;
  const pop = (at: number) => 1 + 0.06 * clamp(1 - Math.abs(t - at) / 6);
  const code = (x: number, label: string, on: boolean, at: number) => (
    <g transform={`translate(${x} 790) scale(${on ? pop(at) : 1}) translate(${-x} -790)`}>
      <rect x={x - 160} y="680" width="320" height="220" rx="16" fill={on ? '#3A2A10' : '#10242A'} stroke={on ? '#F4B860' : '#33545C'} strokeWidth="5" />
      <text x={x} y="822" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="84" fill={on ? '#F4B860' : '#5F7A80'}>{label}</text>
    </g>
  );
  return (
    <g>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#071018" />
      <Glow x={540} y={820} r={620} kind="red" o={first || second ? 0.3 : 0.12} />
      <path d="M 110 420 L 970 420 L 1040 1510 L 40 1510 Z" fill="#152A31" stroke="#5F7A80" strokeWidth="10" />
      {code(340, '1202', first, 38)}
      {code(740, '1201', second, 62)}
      <Dust t={t} seed={51} x0={80} y0={380} w={920} h={1080} n={32} o={0.22} />
    </g>
  );
};

/** MERGE 1 — S5+S6, one alarm shot (13.85–16.93 s, t 0–92). Wide Eagle, alarm light flashing
 *  (no text), push-in that settles before "Twelve-oh-two" (15.12 s, t=38) into the console,
 *  where the codes light on their words. Hard cut in (alarm impact), dip out. */
const AlarmShot: React.FC<{ t: number }> = ({ t }) => {
  const alarm = Math.floor(t / 5) % 2 === 0;
  const toConsole = easeInOut(fade(t, 24, 38));
  return (
    <g>
      <g opacity={1 - toConsole} transform={camT(540, 820, lerp(1.0, 1.5, easeInOut(fade(t, 0, 38))))}>
        <Moon t={t} id="s5v28" horizon={1560} />
        <Eagle x={540 + Math.sin(t / 16) * 14} y={820 + t * 1.1} s={2.1} tilt={Math.sin(t / 14) * 2.4} t={t} flame={0.7} />
        <circle cx="130" cy="295" r="34" fill={alarm ? '#FF5A4A' : '#4A1D1D'} stroke="#F4E9D2" strokeWidth="4" />
        {alarm ? <Glow x={130} y={295} r={150} kind="red" o={0.55} /> : null}
      </g>
      <g opacity={toConsole} transform={camT(540, 940, lerp(1.14, 1.0, toConsole) + 0.03 * fade(t, 38, 92))}>
        <AlarmCodes t={t} />
      </g>
    </g>
  );
};

/** Dust haze with rounded rocks jutting through it as reference points (v2.8: boulder
 *  silhouettes, not spikes). Layered haze drifts for depth. */
const DustHaze: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x="-500" y="-500" width="2080" height="2920" fill="#1A1D1A" />
    {Array.from({ length: 22 }).map((_, i) => {
      const x = rnd(81, i) * 1080 + Math.sin(t / 30 + i) * 24;
      const y = 300 + rnd(82, i) * 1400;
      const r = 60 + rnd(83, i) * 160;
      return <ellipse key={i} cx={x} cy={y} rx={r * 2} ry={r * 0.6} fill="#A7ADA8" opacity={0.08 + rnd(84, i) * 0.12} />;
    })}
    {Array.from({ length: 12 }).map((_, i) => {
      const x = rnd(87, i) * 1080 + Math.cos(t / 24 + i * 1.7) * 30;
      const y = 500 + rnd(88, i) * 1100;
      const r = 26 + rnd(89, i) * 70;
      return <ellipse key={`f${i}`} cx={x} cy={y} rx={r * 2} ry={r * 0.55} fill="#C9CFC9" opacity={0.16 + rnd(90, i) * 0.16} />;
    })}
    {Array.from({ length: 7 }).map((_, i) => {
      const x = 110 + i * 145 + rnd(85, i) * 50;
      const h = 340 + rnd(86, i) * 300;
      const w = 95 + rnd(95, i) * 70;
      const top = 1920 - h;
      return (
        <path
          key={i}
          d={`M ${x - w} 1920 L ${x - w * 0.72} ${top + h * 0.34} Q ${x - w * 0.4} ${top + 10} ${x + w * 0.1} ${top} Q ${x + w * 0.62} ${top + h * 0.2} ${x + w * 0.8} ${top + h * 0.52} L ${x + w} 1920 Z`}
          fill={i % 2 ? '#4A555B' : '#3B464D'}
          stroke="#11181D"
          strokeWidth="4"
        />
      );
    })}
    <Dust t={t} seed={87} x0={0} y0={200} w={1080} h={1600} n={60} o={0.4} />
  </g>
);

/** MERGE 2 — S11+S12, one dust shot (35.71–40.34 s, t 0–139). Low-wide plume, push in through
 *  the lifting dust; the push deepens in the pause after "abort" (t~86) as the haze takes over
 *  and the rocks emerge. One continuous descent, not two dust images. */
const DustShot: React.FC<{ t: number }> = ({ t }) => {
  const p = clamp(t / 92);
  const toHaze = easeInOut(fade(t, 62, 98));
  return (
    <g>
      <g opacity={1 - toHaze * 0.92} transform={camT(540, 1120, 1 + 0.2 * easeInOut(fade(t, 0, 98)))}>
        <Moon t={t} id="s11v28" horizon={1110} mx={260} my={560} />
        {Array.from({ length: 26 }).map((_, i) => {
          const side = i % 2 ? 1 : -1;
          const d = (0.2 + rnd(71, i)) * clamp(t / 80);
          const x = 540 + side * (60 + d * 560);
          const y = 1280 - d * (90 + rnd(72, i) * 200);
          const r = 18 + d * 100;
          return <ellipse key={i} cx={x} cy={y} rx={r * 1.8} ry={r * 0.55} fill="#A7ADA8" opacity={(1 - d) * 0.24} />;
        })}
        <Eagle x={540 + Math.sin(t / 18) * 10} y={1080 - p * 90} s={1.25} tilt={Math.sin(t / 15) * 1.8} t={t} flame={0.9 * (1 - toHaze * 0.6)} />
        <Glow x={540} y={1290} r={420} o={0.28 * p * (1 - toHaze)} />
      </g>
      <g opacity={toHaze} transform={camT(540, 1100, lerp(1.12, 1.0, toHaze) + 0.04 * fade(t, 98, 139))}>
        <DustHaze t={t} />
      </g>
      {/* dust sheets crossing the lens through the whole shot — the descent never sits still */}
      {[0, 1, 2].map((i) => {
        const q = ((t + i * 47) % 139) / 139;
        return <ellipse key={i} cx={-200 + q * 1480} cy={700 + i * 340} rx={420} ry={90} fill="#C9CFC9" opacity={0.1 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
};

/** Contact probe macro. Blue light snaps on at "Contact" (47.88 s, t=7). No label text. */
const Contact: React.FC<{ t: number }> = ({ t }) => {
  const down = easeOut(clamp(t / 14));
  const on = t >= 7;
  const ring = clamp((t - 7) / 26);
  return (
    <g>
      <Moon t={t} id="s16v28" horizon={1260} mx={260} my={560} />
      <path d="M 300 260 L 350 1180 L 410 1180 L 380 260 Z" fill="#B89B58" stroke="#171A1D" strokeWidth="6" />
      <path d={`M 350 ${620 + down * 500} L 350 1170`} stroke="#D8D0B8" strokeWidth="14" strokeLinecap="round" />
      <circle cx="350" cy={1182 + down * 18} r="18" fill="#D8D0B8" stroke="#171A1D" strokeWidth="5" />
      <ellipse cx="350" cy={1204} rx="52" ry="12" fill="#02050A" opacity="0.5" />
      {on ? <ellipse cx="350" cy="1206" rx={60 + ring * 340} ry={14 + ring * 40} fill="none" stroke="#A7ADA8" strokeWidth="5" opacity={(1 - ring) * 0.5} /> : null}
      <circle cx="350" cy={620 + down * 500} r={on ? 28 : 18} fill={on ? '#8FD9E8' : '#3B464D'} stroke="#F4E9D2" strokeWidth="5" />
      {on ? <Glow x={350} y={1120} r={280} kind="cool" o={0.75} /> : null}
    </g>
  );
};

/** Wide Eagle at rest; radio rings are events, one per clause — Houston (t=33),
 *  Tranquility (t=66), landed (t=132, largest). Title card kept, fading in with the clause. */
const Tranquility: React.FC<{ t: number }> = ({ t }) => {
  const settle = t >= 33 ? Math.sin((t - 33) / 5) * 7 * Math.exp(-(t - 33) / 12) : 0;
  const card = fade(t, 48, 72);
  const rings = [
    { at: 33, max: 300 },
    { at: 66, max: 420 },
    { at: 132, max: 560 },
  ];
  return (
    <g>
      <Moon t={t} id="s17v28" horizon={1150} mx={260} my={560} />
      <Eagle x={540} y={1110 + settle} s={1.45} t={t} landed />
      {rings.map((r, i) => {
        const q = clamp((t - r.at) / 62);
        return q > 0 && q < 1 ? (
          <circle key={i} cx="540" cy="930" r={90 + q * r.max} fill="none" stroke="#8FD9E8" strokeWidth={5 - q * 3} opacity={(1 - q) * 0.5} />
        ) : null;
      })}
      <g opacity={card}>
        <rect x="150" y="1360" width="780" height="120" rx="18" fill="#071018" opacity="0.78" />
        <text x="540" y="1394" textAnchor="middle" fontFamily={FONT.ui} fontSize="24" fill="#8FD9E8" letterSpacing="5">HOUSTON / TRANQUILITY BASE</text>
        <text x="540" y="1448" textAnchor="middle" fontFamily={FONT.title} fontWeight="700" fontSize="40" fill="#F4E9D2">THE EAGLE HAS LANDED.</text>
      </g>
    </g>
  );
};

/** MERGE 4 — S16+S17, one landing shot (47.64–53.34 s, t 0–171). Macro probe, blue light on
 *  "Contact", then pull back to the wide Eagle as it settles on the impact cue (f1462, t=33)
 *  and the rings expand per clause. The blue flash carries across the pull-back. Rail turns
 *  red at T-10 (50.00 s, t=71) inside the shot, unchanged. Hard cut in (contact impact). */
const LandingShot: React.FC<{ t: number }> = ({ t }) => {
  const pull = easeInOut(fade(t, 30, 64));
  return (
    <g>
      <g opacity={1 - pull} transform={camT(420, 1080, lerp(1.25, 0.6, pull))}>
        <Contact t={t} />
      </g>
      <g opacity={pull} transform={camT(540, 1080, lerp(1.3, 1.0, pull) + 0.03 * fade(t, 64, 171))}>
        <Tranquility t={t} />
      </g>
    </g>
  );
};

/** S3: the rule as a cyan schematic — EYES / COMPUTER -> ARMSTRONG -> HANDS. A pulse travels
 *  the links and a ground line draws beneath; no title labels (the narration says them). */
const Schematic: React.FC<{ t: number }> = ({ t }) => {
  const lit = (at: number) => (t >= at ? 1 : 0.25);
  const node = (x: number, y: number, label: string, on: number) => {
    const s = 1 + 0.05 * clamp(1 - Math.abs(t - on) / 7);
    return (
      <g opacity={0.35 + 0.65 * lit(on)} transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
        <rect x={x - 140} y={y - 52} width="280" height="104" rx="16" fill="#071018" stroke="#8FD9E8" strokeWidth="4" />
        <text x={x} y={y + 12} textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="30" fill="#8FD9E8" letterSpacing="3">{label}</text>
      </g>
    );
  };
  // pulse dot: EYES->COMPUTER (t 10-26), down to ARMSTRONG (30-44), ARMSTRONG->HANDS (48-64),
  // then falls to the ground line (68-90) as "watches the ground" lands
  const pulseAt = (a: number, b: number, x0: number, y0: number, x1: number, y1: number) => {
    const q = clamp((t - a) / (b - a));
    return t >= a && t <= b ? <circle cx={lerp(x0, x1, q)} cy={lerp(y0, y1, q)} r="13" fill="#F4B860" /> : null;
  };
  const ground = easeOut(fade(t, 62, 92));
  return (
    <g>
      <Archive t={t} id="s3v28" drift={-t * 0.35} />
      <g transform="translate(0 420)">
        {node(270, 200, 'EYES', 0)}
        {node(810, 200, 'COMPUTER', 18)}
        {node(270, 430, 'ARMSTRONG', 36)}
        {node(810, 430, 'HANDS', 54)}
        <path d="M 400 200 L 680 200" stroke="#8FD9E8" strokeWidth="5" opacity={lit(18)} />
        <path d="M 270 252 L 270 378" stroke="#8FD9E8" strokeWidth="5" opacity={lit(36)} />
        <path d="M 400 430 L 680 430" stroke="#8FD9E8" strokeWidth="5" opacity={lit(54)} />
        {pulseAt(10, 26, 400, 200, 680, 200)}
        {pulseAt(30, 44, 270, 252, 270, 378)}
        {pulseAt(48, 64, 400, 430, 680, 430)}
        {pulseAt(68, 90, 540, 500, 540, 740)}
        <path d={`M ${540 - 330 * ground} 760 Q 540 716 ${540 + 330 * ground} 760`} fill="none" stroke="#F4B860" strokeWidth="5" opacity={ground} />
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 240 + i * 75;
          return Math.abs(x - 540) < 330 * ground ? (
            <path key={i} d={`M ${x} 764 L ${x - 26} 800`} stroke="#F4B860" strokeWidth="4" opacity={0.7 * ground} />
          ) : null;
        })}
      </g>
    </g>
  );
};

/** S9: fuel gauge macro — needle falls and settles at 5%, warning badge gated on the warning
 *  state (t=42), needle vibrates once the warning is on. No FUEL QUANTITY label. */
const FuelGauge: React.FC<{ t: number }> = ({ t }) => {
  const p = easeOut(clamp(t / 95));
  const warn = t >= 42;
  const vib = warn ? Math.sin(t * 2.6) * 1.6 : 0;
  const angle = lerp(-115, 115, p) + vib;
  const rad = (a: number) => (a * Math.PI) / 180;
  const nx = 540 + Math.sin(rad(angle)) * 300;
  const ny = 900 - Math.cos(rad(angle)) * 300;
  const badgePop = 1 + 0.08 * clamp(1 - Math.abs(t - 42) / 7);
  const glint = fade(t, 96, 140);
  return (
    <g transform={camT(540, 940, 1 + 0.06 * fade(t, 0, 148))}>
      <rect x="-500" y="-500" width="2080" height="2920" fill="#071018" />
      <Glow x={540} y={900} r={560} o={warn ? 0.3 + 0.06 * Math.sin(t / 6) : 0.18} kind={warn ? 'red' : undefined} />
      <circle cx="540" cy="900" r="380" fill="#0D222A" stroke="#8FD9E8" strokeWidth="6" />
      <circle cx="540" cy="900" r="330" fill="none" stroke="#33545C" strokeWidth="3" />
      {[-115, -57, 0, 57, 115].map((a, i) => (
        <g key={i}>
          <line x1={540 + Math.sin(rad(a)) * 300} y1={900 - Math.cos(rad(a)) * 300} x2={540 + Math.sin(rad(a)) * 345} y2={900 - Math.cos(rad(a)) * 345} stroke={i === 4 ? '#FF5A4A' : '#F4E9D2'} strokeWidth="6" />
          <text x={540 + Math.sin(rad(a)) * 250} y={900 - Math.cos(rad(a)) * 250 + 12} textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill={i === 4 ? '#FF5A4A' : '#8FD9E8'}>{['F', '3/4', '1/2', '1/4', 'E'][i]}</text>
        </g>
      ))}
      <line x1="540" y1="900" x2={nx} y2={ny} stroke="#F4B860" strokeWidth="10" strokeLinecap="round" />
      <circle cx="540" cy="900" r="34" fill="#2B2F33" stroke="#D8C48F" strokeWidth="5" />
      <path d={`M ${300 + glint * 480} 560 L ${380 + glint * 480} 1240`} stroke="#ffffff" strokeWidth="26" opacity={0.07 * Math.sin(glint * Math.PI)} strokeLinecap="round" />
      {warn ? (
        <g transform={`translate(540 1305) scale(${badgePop}) translate(-540 -1305)`}>
          <rect x="380" y="1260" width="320" height="90" rx="12" fill="#FF5A4A" opacity="0.95" />
          <text x="540" y="1320" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="36" fill="#F4E9D2" letterSpacing="4">5% LEFT</text>
        </g>
      ) : null}
    </g>
  );
};

/** S10: 90, then 60, then 30, popping as they light on their words (t 7 / 62 / 97).
 *  No caption, no label — the numbers are the text. */
const FuelSchematic: React.FC<{ t: number }> = ({ t }) => {
  const nums = [
    { n: '90', at: 7, red: false },
    { n: '60', at: 62, red: false },
    { n: '30', at: 97, red: true },
  ];
  return (
    <g>
      <Archive t={t} id="s10v28" drift={-t * 0.3} />
      {t >= 97 ? <Glow x={540} y={1080} r={620} kind="red" o={0.22 + 0.08 * Math.sin(t / 5)} /> : null}
      {nums.map((d, i) => {
        const on = t >= d.at;
        const s = on ? 1 + 0.045 * clamp(1 - Math.abs(t - d.at) / 7) : 1;
        const cy = 590 + i * 300;
        return (
          <g key={i} opacity={on ? 1 : 0.28} transform={`translate(540 ${cy}) scale(${s}) translate(-540 ${-cy})`}>
            <rect x="140" y={480 + i * 300} width="800" height="220" rx="20" fill="#071018" stroke={d.red ? '#FF5A4A' : '#F4B860'} strokeWidth="5" />
            <text x="540" y={480 + i * 300 + 148} textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="130" fill={d.red ? '#FF5A4A' : '#F4B860'}>{d.n}</text>
          </g>
        );
      })}
    </g>
  );
};

/** S2: the Archivist from behind, in silhouette — face never shown. He steps in, raises his
 *  left arm to point at the Moon in the slot (first 20 frames), then braces his hand on the
 *  slot frame as the fuel line lands. Hand-drawn: the rig has no back view. */
const ArchivistSilhouette: React.FC<{ t: number }> = ({ t }) => {
  const raise = easeOut(clamp(t / 20));
  const brace = easeInOut(fade(t, 58, 92));
  const hx = lerp(lerp(-60, -90, raise), -215, brace);
  const hy = lerp(lerp(30, -250, raise), -190, brace);
  const step = easeInOut(fade(t, 0, 46));
  const bob = Math.sin(clamp(t / 46) * Math.PI) * -7;
  return (
    <g transform={`translate(${742 - step * 42} ${1450 + bob}) scale(0.95)`}>
      <ellipse cx={0} cy={152} rx={84} ry={14} fill="#000" opacity={0.3} />
      <path d="M -52 -118 Q 0 -132 52 -118 L 46 96 Q 0 110 -46 96 Z" fill="#0B252C" stroke="#050C11" strokeWidth="4" strokeLinejoin="round" />
      <path d="M -34 96 L -30 140 M 34 96 L 30 140" stroke="#050C11" strokeWidth="24" strokeLinecap="round" />
      <ellipse cx={-30} cy={146} rx={20} ry={10} fill="#0B171D" stroke="#050C11" strokeWidth={3} />
      <ellipse cx={30} cy={146} rx={20} ry={10} fill="#0B171D" stroke="#050C11" strokeWidth={3} />
      {/* right arm hangs, slight swing as he steps in */}
      <path d={`M 44 -96 L ${66 + Math.sin(t / 14) * 5} 26`} stroke="#050C11" strokeWidth={26} strokeLinecap="round" />
      <path d={`M 44 -96 L ${66 + Math.sin(t / 14) * 5} 26`} stroke="#0B252C" strokeWidth={18} strokeLinecap="round" />
      {/* left arm: hangs, rises to point, then braces on the slot frame */}
      <path d={`M -44 -96 L ${hx} ${hy}`} stroke="#050C11" strokeWidth={26} strokeLinecap="round" />
      <path d={`M -44 -96 L ${hx} ${hy}`} stroke="#0B252C" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={hx} cy={hy} rx={16} ry={20} fill="#0B252C" stroke="#050C11" strokeWidth={4} />
      <circle cx={0} cy={-176} r={62} fill="#050C11" />
      <path d="M -74 -142 Q -84 -246 0 -248 Q 84 -246 74 -142 L 56 -142 Q 60 -196 40 -216 Q 10 -210 -16 -224 Q -52 -206 -56 -142 Z" fill="#0B171D" stroke="#050C11" strokeWidth={4} strokeLinejoin="round" />
      <path d="M 64 -212 Q 76 -160 68 -118 L 58 88" stroke="#F4B860" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/** Eyes behind the sunglasses, holding his breath — no blink. Lenses are a dark tint the eyes
 *  show through, with bridge, temple arms and one glint sweep per lens (the only movement). */
const EyesClose: React.FC<{ t: number }> = ({ t }) => {
  const eye = (cx: number) => (
    <g>
      <path d={`M ${cx - 150} 960 Q ${cx} 810 ${cx + 150} 960 Q ${cx} 1080 ${cx - 150} 960 Z`} fill="#F4E9D2" stroke="#050C11" strokeWidth="8" />
      <circle cx={cx} cy={958} r="60" fill="#12343B" />
      <circle cx={cx} cy="958" r="28" fill="#050C11" />
      <circle cx={cx - 18} cy={938} r="12" fill="#F4E9D2" opacity="0.9" />
    </g>
  );
  const glint = fade(t, 96, 122);
  const lens = (cx: number) => (
    <g>
      <ellipse cx={cx} cy={960} rx={168} ry={112} fill="#0D0F1C" opacity={0.45} />
      <ellipse cx={cx} cy={960} rx={168} ry={112} fill="none" stroke="#050C11" strokeWidth={6} />
      <path d={`M ${cx - 90 + glint * 60} 1020 L ${cx + 40 + glint * 60} 890`} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      <path d={`M ${cx + 70 + glint * 40} 1030 L ${cx + 120 + glint * 40} 970`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    </g>
  );
  return (
    <g>
      <rect x="-500" y="-500" width="2080" height="2920" fill="#071018" />
      <Glow x={540} y={960} r={520} o={0.18} />
      {eye(340)}
      {eye(740)}
      <path d="M 508 948 L 572 948" stroke="#050C11" strokeWidth={8} strokeLinecap="round" />
      <path d="M 172 952 L 30 936 M 908 952 L 1050 936" stroke="#050C11" strokeWidth={7} strokeLinecap="round" />
      {lens(340)}
      {lens(740)}
      <Dust t={t} seed={93} x0={100} y0={700} w={880} h={600} n={20} o={0.2} />
    </g>
  );
};

/** MERGE 3 — S13+S14, one Archivist shot (40.34–44.63 s, t 0–129). First sight of the face:
 *  waist-up, face brightest, he reaches and braces as he speaks; then a slow push to the eyes
 *  close-up across the pause after "times" (42.75–43.03 s, t 72–80). The camera moves, he
 *  does not — the held breath is still the point. Sunglasses kept, face as accepted. */
const ArchivistShot: React.FC<{ t: number }> = ({ t }) => {
  const a = poseAt(t, [
    { f: 0, p: { x: 540, y: 1850, scale: 5.0, yaw: 0.65, expr: 'neutral', glasses: 1, look: 0.8, armL: { a: 12, b: -10 }, armR: { a: 14, b: -8 } } },
    { f: 34, p: { x: 540, y: 1844, scale: 5.08, yaw: 0.62, tilt: 2, armL: { a: 48, b: -55 }, armR: { a: 66, b: -48 } } },
    { f: 64, p: { x: 540, y: 1852, scale: 5.12, yaw: 0.6, tilt: 1, armL: { a: 68, b: -78 }, armR: { a: 82, b: -66 } } },
    { f: 90, p: { x: 540, y: 1850, scale: 5.12, yaw: 0.6, tilt: 0, armL: { a: 68, b: -78 }, armR: { a: 82, b: -66 } } },
  ]);
  const toEyes = easeInOut(fade(t, 70, 86));
  return (
    <g>
      <g opacity={1 - toEyes} transform={camT(540, 920, 1 + 0.38 * easeInOut(fade(t, 52, 86)))}>
        <Archive t={t} id="s13v28" drift={-t * 0.4} />
        <Hero look={ARCHIVIST} pose={a} shadow={0.55} rimId="rimR" />
        <Glow x={540} y={900} r={420} o={0.22} />
      </g>
      <g opacity={toEyes} transform={camT(540, 960, lerp(1.16, 1.0, toEyes))}>
        <EyesClose t={t} />
      </g>
    </g>
  );
};

/** S18: the Archivist pulls the archive slot closed through "unreachable" (ends 55.64 s, t=69),
 *  the show mark resolves as "because one man chose…" begins, slow push throughout, CONTACT
 *  held for the final 0.88 s (rail overlay). End-card CONTACT stays as accepted. */
const EndCard28: React.FC<{ t: number }> = ({ t }) => {
  const close = easeInOut(fade(t, 22, 69));
  const gap = lerp(760, 300, close);
  const a = poseAt(t, [
    { f: 0, p: { x: 540, y: 1390, scale: 0.82, yaw: 0.18, expr: 'neutral', glasses: 1, armL: { a: 12, b: -10 }, armR: { a: 16, b: -8 } } },
    { f: 30, p: { x: 528, y: 1386, scale: 0.84, yaw: 0.3, tilt: -3, armR: { a: 78, b: -18 } } },
    { f: 69, p: { x: 540, y: 1382, scale: 0.86, yaw: 0.1, tilt: 0, armL: { a: 30, b: -30 }, armR: { a: 58, b: -30 } } },
    { f: 110, p: { x: 540, y: 1380, scale: 0.86, yaw: 0, expr: 'cool', armL: { a: 14, b: -10 }, armR: { a: 72, b: -14 }, handR: 'point' } },
    { f: 226, p: { x: 540, y: 1380, scale: 0.86, yaw: 0, expr: 'cool', armR: { a: 72, b: -14 }, handR: 'point' } },
  ]);
  const mark = fade(t, 69, 104);
  const line1 = fade(t, 0, 26);
  const line2 = fade(t, 26, 58);
  return (
    <g transform={camT(540, 1020, 1 + 0.07 * easeInOut(fade(t, 0, 226)))}>
      <Archive t={t} id="s18v28" end drift={-t * 0.25} />
      {/* archive slot doors closing behind him */}
      <g>
        <rect x={540 - gap / 2 - 560} y="880" width="560" height="820" fill="#0D222A" stroke="#8FD9E8" strokeWidth="3" opacity="0.92" />
        <rect x={540 + gap / 2} y="880" width="560" height="820" fill="#0D222A" stroke="#8FD9E8" strokeWidth="3" opacity="0.92" />
        <rect x={540 - gap / 2 - 6} y="880" width="6" height="820" fill="#F4B860" opacity={0.35 + 0.5 * close} />
        <rect x={540 + gap / 2} y="880" width="6" height="820" fill="#F4B860" opacity={0.35 + 0.5 * close} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity="0.35">
            <rect x={540 - gap / 2 - 520} y={1010 + i * 170} width="440" height="5" fill="#8FD9E8" />
            <rect x={540 + gap / 2 + 80} y={1010 + i * 170} width="440" height="5" fill="#8FD9E8" />
          </g>
        ))}
        <Glow x={540} y={1280} r={380} o={0.16 + 0.2 * close} />
      </g>
      <Hero look={ARCHIVIST} pose={a} shadow={0.5} rimId="rimR" />
      <g transform="translate(540 520)">
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize="28" fill="#8FD9E8" letterSpacing="9" opacity={line1}>THE LAST 60 SECONDS</text>
        <text y="92" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="58" fill="#F4E9D2" letterSpacing="2" opacity={line2}>APOLLO 11: TOUCHDOWN</text>
        <text y="182" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="82" fill="#8FD9E8" letterSpacing="2" opacity={0.35 + 0.65 * mark}>CONTACT</text>
        <rect x={-260 * mark} y="226" width={520 * mark} height="5" rx="2.5" fill="#8FD9E8" opacity="0.55" />
      </g>
    </g>
  );
};

// --- the 14 shots ----------------------------------------------------------

export const S1: React.FC<ShotProps> = ({ t }) => {
  const hand = -90 + t * 5.2; // second hand sweeping as the date is spoken
  const rad = (hand * Math.PI) / 180;
  return (
    <g transform={camT(540, 900, kf(t, [[0, 1.35], [45, 1.08], [69, 1.05]]))}>
      <Archive t={t} id="s1v28" drift={-t * 0.5} />
      <circle cx="540" cy="900" r="330" fill="#071018" stroke="#F4B860" strokeWidth="14" opacity="0.96" />
      <circle cx="540" cy="900" r="286" fill="none" stroke="#F4E9D2" strokeWidth="3" opacity="0.24" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const litDot = t / 69 >= i / 12;
        return <circle key={i} cx={540 + Math.cos(a) * 268} cy={900 + Math.sin(a) * 268} r={i % 3 === 0 ? 8 : 4} fill={litDot ? '#F4B860' : '#5F7A80'} opacity={litDot ? 0.95 : 0.5} />;
      })}
      <line x1="540" y1="900" x2={540 + Math.cos(rad) * 240} y2={900 + Math.sin(rad) * 240} stroke="#8FD9E8" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      <circle cx="540" cy="900" r="16" fill="#F4B860" />
      <text x="540" y="965" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="220" fill="#F4B860">60</text>
      <text x="540" y="1060" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">20 JUL 1969</text>
      <Glow x={540} y={900} r={480} o={0.18 + 0.08 * Math.sin(t / 7)} />
    </g>
  );
};

export const S2: React.FC<ShotProps> = ({ t }) => {
  const moonY = 690 + easeInOut(fade(t, 10, 111)) * 56;
  return (
    <g>
      <Archive t={t} id="s2v28" drift={-t * 0.45} />
      <rect x="140" y="330" width="800" height="730" rx="24" fill="#071018" stroke="#8FD9E8" strokeWidth="4" opacity="0.9" />
      <rect x="176" y="366" width="728" height="658" rx="12" fill="#0D222A" stroke="#F4B860" strokeWidth="2" />
      <path d="M 250 940 L 830 470" stroke="#F4B860" strokeWidth="3" opacity="0.32" />
      <circle cx="540" cy={moonY + 30} r="170" fill="none" stroke="#8FD9E8" strokeWidth="4" opacity="0.55" />
      <circle cx="540" cy={moonY + 30} r="118" fill="#F4E9D2" opacity="0.9" />
      <circle cx="572" cy={moonY - 4} r="24" fill="#A9BFC3" opacity="0.5" />
      <Eagle x={540 + Math.sin(t / 15) * 16} y={moonY - 150 + easeInOut(fade(t, 0, 111)) * 44} s={0.62} tilt={Math.sin(t / 13) * 3} t={t} flame={0.55} />
      <text x="540" y="988" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="58" fill="#F4E9D2">APOLLO 11</text>
      <ArchivistSilhouette t={t} />
    </g>
  );
};

export const S3: React.FC<ShotProps> = ({ t }) => <Schematic t={t} />;

export const S4: React.FC<ShotProps> = ({ t }) => <HandSwitch t={t} pull={0} />;

export const S5: React.FC<ShotProps> = ({ t }) => <AlarmShot t={t} />;

export const S7: React.FC<ShotProps> = ({ t }) => <HandSwitch t={t} />;

/** S8 long hold, event chain: shadow sweep + boulder parallax + Eagle drift, then the height
 *  tape appears in the pause after "ground" (t=135) and its marker drops through
 *  "Aldrin reads the height" (t=148–197). No numerals — the script quotes no figure. */
export const S8: React.FC<ShotProps> = ({ t }) => {
  const tape = fade(t, 135, 148);
  const drop = easeInOut(fade(t, 148, 197));
  return (
    <g transform={camT(540, 1120, kf(t, [[0, 1.0], [197, 1.12]]))}>
      <Boulders t={t} drift={-t * 0.55} />
      <Eagle x={760 - t * 0.7} y={700 + t * 0.55} s={0.72} tilt={Math.sin(t / 16) * 2.5} t={t} flame={0.65} />
      <g opacity={tape}>
        <rect x="86" y="680" width="54" height="620" rx="12" fill="#071018" opacity="0.72" stroke="#8FD9E8" strokeWidth="3" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={i % 2 ? 104 : 96} y={716 + i * 68} width={i % 2 ? 18 : 34} height="4" fill="#8FD9E8" opacity="0.65" />
        ))}
        <path d={`M 62 ${716 + drop * 540} L 164 ${716 + drop * 540}`} stroke="#F4B860" strokeWidth="7" strokeLinecap="round" />
        <circle cx="113" cy={716 + drop * 540} r="13" fill="#F4B860" stroke="#071018" strokeWidth="4" />
      </g>
    </g>
  );
};

export const S9: React.FC<ShotProps> = ({ t }) => <FuelGauge t={t} />;

export const S10: React.FC<ShotProps> = ({ t }) => <FuelSchematic t={t} />;

export const S11: React.FC<ShotProps> = ({ t }) => <DustShot t={t} />;

export const S13: React.FC<ShotProps> = ({ t }) => <ArchivistShot t={t} />;

export const S15: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(540, 1180, kf(t, [[0, 1.12], [90, 1.0]]))}>
    <Boulders t={t} drift={t * 0.5} />
    <Eagle x={620 - t * 0.8} y={760 + t * 0.9} s={0.85} tilt={Math.sin(t / 14) * 3} t={t} flame={0.8} />
    {[0, 1].map((i) => {
      const q = ((t + i * 45) % 90) / 90;
      return <ellipse key={i} cx={-160 + q * 1400} cy={1180 + i * 260} rx={380} ry={80} fill="#C9CFC9" opacity={0.09 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

export const S16: React.FC<ShotProps> = ({ t }) => <LandingShot t={t} />;

export const S18: React.FC<ShotProps> = ({ t }) => <EndCard28 t={t} />;

export const shots = { S1, S2, S3, S4, S5, S7, S8, S9, S10, S11, S13, S15, S16, S18 };
