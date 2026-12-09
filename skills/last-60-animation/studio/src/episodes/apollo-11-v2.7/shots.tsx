import React from 'react';
import {
  ShotProps, Hero, LOOKS, poseAt, kf, clamp, lerp, easeOut, camT, rnd, Glow, Dust, FONT,
} from '../../engine';

// Apollo 11 v2.7 — the true 60-second episode (158 words, 18 shots, 60.88 s, end f:1826).
// Shot spec: apollo-11-v2.7-storyboard.md. Each shot is a pure function of its own clock t (frames),
// so the edit can cut, hold, or replay it. No Math.random, no state, no global frame.
// Shared scene pieces are the seed episode's (same Chronarium palette, same rig); the v2.7-only
// shots (clock "60", schematic, fuel gauge, 90/60/30, dust haze, Archivist close-ups) are new here.

const ARCHIVIST = LOOKS.archivist;

const Archive: React.FC<{ t: number; id: string; end?: boolean }> = ({ t, id, end = false }) => (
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
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i}>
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

const HandSwitch: React.FC<{ t: number; pull?: number }> = ({ t, pull }) => {
  const p = pull ?? easeOut(clamp((t - 4) / 16));
  return (
    <g transform={camT(540, 980, kf(t, [[0, 1.08], [75, 1.0]]))}>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#0B171D" />
      <Glow x={780} y={620} r={520} o={0.32} kind="cool" />
      <path d="M 120 1180 L 180 760 Q 200 660 330 640 L 620 600 L 690 840 L 420 930 L 380 1320 Z" fill="#12343B" stroke="#050C11" strokeWidth="12" />
      <path d="M 600 690 Q 720 610 842 664 L 948 742 Q 996 786 964 832 L 912 884 Q 872 916 824 884 L 742 824 L 650 850 Z" fill="#E8D8BF" stroke="#050C11" strokeWidth="9" />
      <rect x="360" y="980" width="520" height="250" rx="26" fill="#24383E" stroke="#8FD9E8" strokeWidth="5" />
      <circle cx="620" cy="1105" r="92" fill="#071018" stroke="#5F7A80" strokeWidth="12" />
      <g transform={`translate(620 1105) rotate(${lerp(-32, 28, p)})`}>
        <rect x="-18" y="-160" width="36" height="190" rx="18" fill="#D8D0B8" stroke="#050C11" strokeWidth="7" />
        <circle cx="0" cy="-164" r="42" fill="#F4B860" stroke="#050C11" strokeWidth="7" />
      </g>
      <text x="620" y="1300" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="6">MANUAL CONTROL</text>
    </g>
  );
};

const Boulders: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Moon t={t} id="s6" horizon={1030} mx={260} my={560} />
    {Array.from({ length: 15 }).map((_, i) => {
      const x = rnd(61, i) * 1080;
      const y = 1110 + rnd(62, i) * 650;
      const r = 22 + rnd(63, i) * 74;
      return (
        <g key={i}>
          <ellipse cx={x + 20} cy={y + r * 0.35} rx={r * 1.3} ry={r * 0.32} fill="#02050A" opacity="0.45" />
          <path d={`M ${x - r} ${y} L ${x - r * 0.55} ${y - r * 0.8} L ${x + r * 0.2} ${y - r} L ${x + r} ${y - r * 0.2} L ${x + r * 0.7} ${y + r * 0.45} Z`} fill={i % 2 ? '#3B464D' : '#4A555B'} stroke="#11181D" strokeWidth="4" />
        </g>
      );
    })}
    <g opacity="0.32" transform={`translate(${540 + Math.sin(t / 20) * 40} 1040) scale(1.8 0.5)`}>
      <Eagle x={0} y={0} s={0.8} t={t} />
    </g>
  </g>
);

const DustPlume: React.FC<{ t: number }> = ({ t }) => {
  const p = clamp(t / 75);
  return (
    <g transform={camT(540, 1120, kf(t, [[0, 1.0], [60, 1.12]]))}>
      <Moon t={t} id="s7" horizon={1110} mx={260} my={560} />
      {Array.from({ length: 26 }).map((_, i) => {
        const side = i % 2 ? 1 : -1;
        const d = (0.2 + rnd(71, i)) * p;
        const x = 540 + side * (60 + d * 520);
        const y = 1280 - d * (80 + rnd(72, i) * 180);
        const r = 18 + d * 90;
        return <ellipse key={i} cx={x} cy={y} rx={r * 1.8} ry={r * 0.55} fill="#A7ADA8" opacity={(1 - d) * 0.22} />;
      })}
      <Eagle x={540} y={1080 - p * 120} s={1.25} t={t} flame={0.9} />
      <Glow x={540} y={1290} r={420} o={0.28 * p} />
    </g>
  );
};

const Contact: React.FC<{ t: number }> = ({ t }) => {
  const down = easeOut(clamp(t / 20));
  const on = t >= 18;
  return (
    <g transform={camT(540, 1180, kf(t, [[0, 1.2], [45, 1.0]]))}>
      <Moon t={t} id="s8" horizon={1260} />
      <path d="M 300 260 L 350 1180 L 410 1180 L 380 260 Z" fill="#B89B58" stroke="#171A1D" strokeWidth="6" />
      <path d={`M 350 ${620 + down * 500} L 350 ${1170}`} stroke="#D8D0B8" strokeWidth="14" strokeLinecap="round" />
      <circle cx="350" cy={1182 + down * 18} r="18" fill="#D8D0B8" stroke="#171A1D" strokeWidth="5" />
      <ellipse cx="350" cy={1204} rx="52" ry="12" fill="#02050A" opacity="0.5" />
      <circle cx="350" cy={620 + down * 500} r={on ? 28 : 18} fill={on ? '#8FD9E8' : '#3B464D'} stroke="#F4E9D2" strokeWidth="5" />
      {on ? <Glow x={350} y={1120} r={260} kind="cool" o={0.7} /> : null}
      <text x="540" y="980" textAnchor="middle" fontFamily={FONT.ui} fontSize="34" fill={on ? '#8FD9E8' : '#F4B860'} letterSpacing="7">CONTACT LIGHT</text>
    </g>
  );
};

const Tranquility: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Moon t={t} id="s9" horizon={1150} />
    <Eagle x={540} y={1110} s={1.45} t={t} landed />
    {[0, 1, 2].map((i) => {
      const p = ((t + i * 20) % 60) / 60;
      return <circle key={i} cx="540" cy="930" r={90 + p * 430} fill="none" stroke="#8FD9E8" strokeWidth={5 - p * 3} opacity={(1 - p) * 0.45} />;
    })}
    <rect x="150" y="1360" width="780" height="120" rx="18" fill="#071018" opacity="0.78" />
    <text x="540" y="1394" textAnchor="middle" fontFamily={FONT.ui} fontSize="24" fill="#8FD9E8" letterSpacing="5">HOUSTON / TRANQUILITY BASE</text>
    <text x="540" y="1448" textAnchor="middle" fontFamily={FONT.title} fontWeight="700" fontSize="40" fill="#F4E9D2">THE EAGLE HAS LANDED.</text>
  </g>
);

// --- v2.7-only shots -------------------------------------------------------

/** S3: the rule as a cyan schematic — EYES / COMPUTER -> ARMSTRONG -> HANDS, drawn link by link. */
const Schematic: React.FC<{ t: number }> = ({ t }) => {
  const draw = easeOut(clamp(t / 70));
  const lit = (at: number) => (t >= at ? 1 : 0.25);
  const node = (x: number, y: number, label: string, on: number) => (
    <g opacity={0.35 + 0.65 * lit(on)}>
      <rect x={x - 140} y={y - 52} width="280" height="104" rx="16" fill="#071018" stroke="#8FD9E8" strokeWidth="4" />
      <text x={x} y={y + 12} textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="30" fill="#8FD9E8" letterSpacing="3">{label}</text>
    </g>
  );
  return (
    <g>
      <Archive t={t} id="s3v27" />
      <text x="540" y="330" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">THE RULE</text>
      <g transform="translate(0 420)">
        {node(270, 200, 'EYES', 0)}
        {node(810, 200, 'COMPUTER', 18)}
        {node(270, 430, 'ARMSTRONG', 36)}
        {node(810, 430, 'HANDS', 54)}
        <path d="M 400 200 L 680 200" stroke="#8FD9E8" strokeWidth="5" opacity={lit(18)} strokeDasharray={draw > 0.5 ? 'none' : '10 12'} />
        <path d="M 270 252 L 270 378" stroke="#8FD9E8" strokeWidth="5" opacity={lit(36)} />
        <path d="M 400 430 L 680 430" stroke="#8FD9E8" strokeWidth="5" opacity={lit(54)} />
        <path d="M 540 570 L 540 730" stroke="#F4B860" strokeWidth="4" opacity={lit(54)} strokeDasharray="12 14" />
        <text x="540" y="810" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#F4B860" letterSpacing="5">WATCHES THE GROUND</text>
      </g>
    </g>
  );
};

/** S5 (tightened per Flag 2): the Eagle, close, against black sky; alarm light at the panel edge. */
const TightEagle: React.FC<{ t: number }> = ({ t }) => {
  const alarm = Math.floor(t / 5) % 2 === 0;
  return (
    <g>
      <Moon t={t} id="s5v27" horizon={1560} />
      <Eagle x={540} y={820} s={2.1} tilt={Math.sin(t / 14) * 2} t={t} flame={0.7} />
      <rect x="60" y="260" width="140" height="70" rx="10" fill={alarm ? '#FF5A4A' : '#4A1D1D'} opacity="0.95" />
      <text x="130" y="306" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="30" fill="#F4E9D2">1202</text>
    </g>
  );
};

/** S6: guidance console — "1202" lights first, then "1201" beside it, in the corrected order. */
const AlarmCodes: React.FC<{ t: number }> = ({ t }) => {
  const first = t >= 4 && t < 28;
  const second = t >= 28;
  return (
    <g transform={camT(540, 940, kf(t, [[0, 1.0], [58, 1.06]]))}>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#071018" />
      <Glow x={540} y={820} r={620} kind="red" o={first || second ? 0.3 : 0.1} />
      <path d="M 110 420 L 970 420 L 1040 1510 L 40 1510 Z" fill="#152A31" stroke="#5F7A80" strokeWidth="10" />
      <text x="540" y="560" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="6">PROGRAM ALARM</text>
      <rect x="180" y="680" width="320" height="220" rx="16" fill={first ? '#3A2A10' : '#10242A'} stroke={first ? '#F4B860' : '#33545C'} strokeWidth="5" />
      <text x="340" y="810" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="84" fill={first ? '#F4B860' : '#5F7A80'}>1202</text>
      <rect x="580" y="680" width="320" height="220" rx="16" fill={second ? '#3A2A10' : '#10242A'} stroke={second ? '#F4B860' : '#33545C'} strokeWidth="5" />
      <text x="740" y="810" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="84" fill={second ? '#F4B860' : '#5F7A80'}>1201</text>
      <Dust t={t} seed={51} x0={80} y0={380} w={920} h={1080} n={32} o={0.22} />
    </g>
  );
};

/** S9: fuel gauge macro — needle falls and settles at 5%, warning light on from t=42. */
const FuelGauge: React.FC<{ t: number }> = ({ t }) => {
  const p = easeOut(clamp(t / 95));
  const angle = lerp(-115, 115, p); // -115 full, +115 empty; 5% sits near the end
  const warn = t >= 42;
  const rad = (a: number) => (a * Math.PI) / 180;
  const nx = 540 + Math.sin(rad(angle)) * 300;
  const ny = 900 - Math.cos(rad(angle)) * 300;
  return (
    <g>
      <rect x="-500" y="-500" width="2080" height="2920" fill="#071018" />
      <Glow x={540} y={900} r={560} o={warn ? 0.3 : 0.18} kind={warn ? 'red' : undefined} />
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
      <text x="540" y="1180" textAnchor="middle" fontFamily={FONT.ui} fontSize="32" fill="#F4E9D2" letterSpacing="6">FUEL QUANTITY</text>
      {warn ? (
        <>
          <rect x="380" y="1260" width="320" height="90" rx="12" fill="#FF5A4A" opacity="0.95" />
          <text x="540" y="1320" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="36" fill="#F4E9D2" letterSpacing="4">5% LEFT</text>
        </>
      ) : null}
    </g>
  );
};

/** S10: fuel schematic — 90, then 60, then 30, lighting exactly on their words (t 7 / 62 / 97). */
const FuelSchematic: React.FC<{ t: number }> = ({ t }) => {
  const nums = [
    { n: '90', on: t >= 7, red: false },
    { n: '60', on: t >= 62, red: false },
    { n: '30', on: t >= 97, red: true },
  ];
  return (
    <g>
      <Archive t={t} id="s10v27" />
      <text x="540" y="380" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">SECONDS OF HOVER</text>
      {nums.map((d, i) => (
        <g key={i} opacity={d.on ? 1 : 0.28}>
          <rect x={140 + i * 0} y={480 + i * 300} width="800" height="220" rx="20" fill="#071018" stroke={d.red ? '#FF5A4A' : '#F4B860'} strokeWidth="5" />
          <text x="540" y={480 + i * 300 + 148} textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="130" fill={d.red ? '#FF5A4A' : '#F4B860'}>{d.n}</text>
        </g>
      ))}
    </g>
  );
};

/** S12: inside the dust haze — rocks jut through it as the only fixed reference points.
 *  Haze is layered (a dim back layer plus smaller brighter puffs that drift with t) so it reads as
 *  depth, not flat ellipses; rocks are tall enough that their tips clear the caption band. */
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
      const x = 120 + i * 140 + rnd(85, i) * 40;
      const h = 560 + rnd(86, i) * 360;
      return <path key={i} d={`M ${x - 85} 1920 L ${x} ${1920 - h} L ${x + 85} 1920 Z`} fill={i % 2 ? '#4A555B' : '#3B464D'} stroke="#11181D" strokeWidth="4" />;
    })}
    <Dust t={t} seed={87} x0={0} y0={200} w={1080} h={1600} n={60} o={0.4} />
  </g>
);

/** S2: the Archivist from behind, in silhouette — back to camera, face never shown.
 *  The rig has no back view, so this is a hand-drawn dark figure in the same proportions:
 *  long teal coat, bob hair, one amber rim light from the archive lamp. His left arm hangs,
 *  then rises over the first 20 frames to point up-left at the Moon inside the slot.
 *  He stands below-right of the slot so he never covers the Moon disc or the APOLLO 11 label. */
const ArchivistSilhouette: React.FC<{ t: number }> = ({ t }) => {
  const p = easeOut(clamp(t / 20));
  const hx = lerp(-60, -90, p);
  const hy = lerp(30, -250, p);
  return (
    <g transform="translate(700 1450) scale(0.95)">
      <ellipse cx={0} cy={152} rx={84} ry={14} fill="#000" opacity={0.3} />
      {/* long coat, back view */}
      <path d="M -52 -118 Q 0 -132 52 -118 L 46 96 Q 0 110 -46 96 Z" fill="#0B252C" stroke="#050C11" strokeWidth="4" strokeLinejoin="round" />
      <path d="M -34 96 L -30 140 M 34 96 L 30 140" stroke="#050C11" strokeWidth="24" strokeLinecap="round" />
      <ellipse cx={-30} cy={146} rx={20} ry={10} fill="#0B171D" stroke="#050C11" strokeWidth={3} />
      <ellipse cx={30} cy={146} rx={20} ry={10} fill="#0B171D" stroke="#050C11" strokeWidth={3} />
      {/* left arm: hangs, then rises to point at the Moon in the slot */}
      <path d={`M -44 -96 L ${hx} ${hy}`} stroke="#050C11" strokeWidth={26} strokeLinecap="round" />
      <path d={`M -44 -96 L ${hx} ${hy}`} stroke="#0B252C" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={hx} cy={hy} rx={16} ry={20} fill="#0B252C" stroke="#050C11" strokeWidth={4} />
      {/* back of the head: bob hair, no face */}
      <circle cx={0} cy={-176} r={62} fill="#050C11" />
      <path d="M -74 -142 Q -84 -246 0 -248 Q 84 -246 74 -142 L 56 -142 Q 60 -196 40 -216 Q 10 -210 -16 -224 Q -52 -206 -56 -142 Z" fill="#0B171D" stroke="#050C11" strokeWidth={4} strokeLinejoin="round" />
      {/* amber rim light from the archive lamp, right edge only */}
      <path d="M 64 -212 Q 76 -160 68 -118 L 58 88" stroke="#F4B860" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/** S13: first full sight of the Archivist's face — medium, waist-up, face the brightest shape.
 *  Hip at y 1850, scale ~5.1: head centre ~y 950, legs cropped below the frame (waist-up).
 *  He looks at the record, not at camera (yaw ~0.4, gaze off to screen-right), neutral
 *  expression — no smile. Sunglasses kept, per Benjamin's decision. */
const ArchivistMedium: React.FC<{ t: number }> = ({ t }) => {
  const a = poseAt(t, [
    { f: 0, p: { x: 540, y: 1850, scale: 5.0, yaw: 0.65, expr: 'neutral', glasses: 1, look: 0.8, armR: { a: 14, b: -8 } } },
    { f: 40, p: { x: 540, y: 1850, scale: 5.1, yaw: 0.6, expr: 'neutral', glasses: 1, look: 0.8, armR: { a: 40, b: -8 } } },
  ]);
  return (
    <g>
      <Archive t={t} id="s13v27" />
      <Hero look={ARCHIVIST} pose={a} shadow={0.55} rimId="rimR" />
      <Glow x={540} y={900} r={420} o={0.22} />
    </g>
  );
};

/** S14: close-up of the Archivist's eyes behind his sunglasses, holding his breath — no blink,
 *  no camera move. Sunglasses stay (Benjamin's call): the lenses are a dark tint the eyes show
 *  through, with the frame bar, bridge and temple arms, and one bright glint per lens so the
 *  glasses read at feed size. Eyes enlarged vs the first pass so the frame feels full. */
const EyesClose: React.FC<{ t: number }> = ({ t }) => {
  const eye = (cx: number) => (
    <g>
      <path d={`M ${cx - 150} 960 Q ${cx} 810 ${cx + 150} 960 Q ${cx} 1080 ${cx - 150} 960 Z`} fill="#F4E9D2" stroke="#050C11" strokeWidth="8" />
      <circle cx={cx} cy={958} r="60" fill="#12343B" />
      <circle cx={cx} cy="958" r="28" fill="#050C11" />
      <circle cx={cx - 18} cy={938} r="12" fill="#F4E9D2" opacity="0.9" />
    </g>
  );
  const lens = (cx: number) => (
    <g>
      <ellipse cx={cx} cy={960} rx={168} ry={112} fill="#0D0F1C" opacity={0.45} />
      <ellipse cx={cx} cy={960} rx={168} ry={112} fill="none" stroke="#050C11" strokeWidth={6} />
      <path d={`M ${cx - 90} 1020 L ${cx + 40} 890`} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      <path d={`M ${cx + 70} 1030 L ${cx + 120} 970`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
    </g>
  );
  return (
    <g>
      <rect x="-500" y="-500" width="2080" height="2920" fill="#071018" />
      <Glow x={540} y={960} r={520} o={0.18} />
      {eye(340)}
      {eye(740)}
      {/* sunglasses: bridge, temple arms, tinted lenses over the eyes */}
      <path d="M 508 948 L 572 948" stroke="#050C11" strokeWidth={8} strokeLinecap="round" />
      <path d="M 172 952 L 30 936 M 908 952 L 1050 936" stroke="#050C11" strokeWidth={7} strokeLinecap="round" />
      {lens(340)}
      {lens(740)}
      <Dust t={t} seed={93} x0={100} y0={700} w={880} h={600} n={20} o={0.2} />
    </g>
  );
};

/** S18: the Archivist closes the archive; the show mark resolves. CONTACT comes from the overlay. */
const EndCard27: React.FC<{ t: number }> = ({ t }) => {
  const a = poseAt(t, [
    { f: 0, p: { x: 540, y: 1390, scale: 0.82, yaw: 0.18, expr: 'neutral', glasses: 1, armR: { a: 16, b: -8 } } },
    { f: 60, p: { x: 540, y: 1380, scale: 0.86, yaw: 0, expr: 'cool', glasses: 1, armR: { a: 72, b: -14 }, handR: 'point' } },
  ]);
  return (
    <g>
      <Archive t={t} id="s18v27" end />
      <Hero look={ARCHIVIST} pose={a} shadow={0.5} rimId="rimR" />
      <g transform={`translate(540 520) scale(${0.92 + 0.08 * easeOut(clamp(t / 60))})`}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize="28" fill="#8FD9E8" letterSpacing="9">THE LAST 60 SECONDS</text>
        <text y="92" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="58" fill="#F4E9D2" letterSpacing="2">APOLLO 11: TOUCHDOWN</text>
        <text y="182" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="82" fill="#8FD9E8" letterSpacing="2">CONTACT</text>
        <rect x="-260" y="226" width="520" height="5" rx="2.5" fill="#8FD9E8" opacity="0.55" />
      </g>
    </g>
  );
};

// --- the 18 shots ----------------------------------------------------------

export const S1: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(540, 900, kf(t, [[0, 1.35], [45, 1.08]]))}>
    <Archive t={t} id="s1v27" />
    <circle cx="540" cy="900" r="330" fill="#071018" stroke="#F4B860" strokeWidth="14" opacity="0.96" />
    <circle cx="540" cy="900" r="286" fill="none" stroke="#F4E9D2" strokeWidth="3" opacity="0.24" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const x = 540 + Math.cos(a) * 268;
      const y = 900 + Math.sin(a) * 268;
      return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 8 : 4} fill="#F4B860" opacity="0.75" />;
    })}
    <text x="540" y="965" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="220" fill="#F4B860">60</text>
    <text x="540" y="1060" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">20 JUL 1969</text>
    <Glow x={540} y={900} r={480} o={0.18} />
  </g>
);

export const S2: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Archive t={t} id="s2v27" />
    <rect x="140" y="330" width="800" height="730" rx="24" fill="#071018" stroke="#8FD9E8" strokeWidth="4" opacity="0.9" />
    <rect x="176" y="366" width="728" height="658" rx="12" fill="#0D222A" stroke="#F4B860" strokeWidth="2" />
    <text x="540" y="454" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">ARCHIVE / 1969</text>
    <path d="M 250 940 L 830 470" stroke="#F4B860" strokeWidth="3" opacity="0.32" />
    <circle cx="540" cy="720" r="170" fill="none" stroke="#8FD9E8" strokeWidth="4" opacity="0.55" />
    <circle cx="540" cy="720" r="118" fill="#F4E9D2" opacity="0.9" />
    <circle cx="572" cy="686" r="24" fill="#A9BFC3" opacity="0.5" />
    <text x="540" y="988" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="58" fill="#F4E9D2">APOLLO 11</text>
    <ArchivistSilhouette t={t} />
  </g>
);

export const S3: React.FC<ShotProps> = ({ t }) => <Schematic t={t} />;

export const S4: React.FC<ShotProps> = ({ t }) => <HandSwitch t={t} pull={0} />;

export const S5: React.FC<ShotProps> = ({ t }) => <TightEagle t={t} />;

export const S6: React.FC<ShotProps> = ({ t }) => <AlarmCodes t={t} />;

export const S7: React.FC<ShotProps> = ({ t }) => <HandSwitch t={t} />;

export const S8: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(540, 1120, kf(t, [[0, 1.0], [197, 1.1]]))}>
    <Boulders t={t} />
  </g>
);

export const S9: React.FC<ShotProps> = ({ t }) => <FuelGauge t={t} />;

export const S10: React.FC<ShotProps> = ({ t }) => <FuelSchematic t={t} />;

export const S11: React.FC<ShotProps> = ({ t }) => <DustPlume t={t} />;

export const S12: React.FC<ShotProps> = ({ t }) => <DustHaze t={t} />;

export const S13: React.FC<ShotProps> = ({ t }) => <ArchivistMedium t={t} />;

export const S14: React.FC<ShotProps> = ({ t }) => <EyesClose t={t} />;

export const S15: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(540, 1180, kf(t, [[0, 1.08], [90, 1.0]]))}>
    <Boulders t={t} />
  </g>
);

export const S16: React.FC<ShotProps> = ({ t }) => <Contact t={t} />;

export const S17: React.FC<ShotProps> = ({ t }) => <Tranquility t={t} />;

export const S18: React.FC<ShotProps> = ({ t }) => <EndCard27 t={t} />;

export const shots = { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18 };
