import React from 'react';
import {
  ShotProps, Hero, LOOKS, Pose, basePose, poseAt, kf, clamp, lerp, easeOut, camT, rnd, Glow, Dust, FONT, CANVAS,
} from '../../engine';

const ARCHIVIST = LOOKS.archivist;
const pose = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });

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

const Moon: React.FC<{ t: number; id: string; horizon?: number }> = ({ t, id, horizon = 1180 }) => (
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
    <circle cx="830" cy="380" r="260" fill={`url(#${id}moon)`} />
    <circle cx="830" cy="380" r="64" fill="#DCE8E7" opacity="0.8" />
    <circle cx="812" cy="362" r="12" fill="#A9BFC3" opacity="0.55" />
    <circle cx="852" cy="402" r="18" fill="#A9BFC3" opacity="0.45" />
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

const Console: React.FC<{ t: number }> = ({ t }) => {
  const alarm = Math.floor(t / 6) % 2 === 0;
  return (
    <g transform={camT(540, 940, kf(t, [[0, 1.0], [60, 1.08]]))}>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#071018" />
      <Glow x={540} y={820} r={620} kind="red" o={alarm ? 0.32 : 0.1} />
      <path d="M 110 420 L 970 420 L 1040 1510 L 40 1510 Z" fill="#152A31" stroke="#5F7A80" strokeWidth="10" />
      <path d="M 150 480 L 930 480 L 982 1450 L 98 1450 Z" fill="#081419" stroke="#8FD9E8" strokeWidth="3" opacity="0.7" />
      {Array.from({ length: 6 }).map((_, r) => (
        <g key={r}>
          <rect x="170" y={540 + r * 132} width="740" height="92" rx="8" fill="#10242A" stroke="#33545C" strokeWidth="3" />
          {Array.from({ length: 9 }).map((__, c) => (
            <rect key={c} x={196 + c * 76} y={566 + r * 132} width="48" height="38" rx="4" fill={(r + c) % 5 === 0 ? '#F4B860' : '#1E4149'} opacity={(r + c) % 5 === 0 ? 0.75 : 0.8} />
          ))}
        </g>
      ))}
      <rect x="250" y="1340" width="580" height="96" rx="10" fill={alarm ? '#FF5A4A' : '#4A1D1D'} opacity="0.9" />
      <text x="540" y="1404" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="52" fill="#F4E9D2" letterSpacing="8">
        PROGRAM ALARM
      </text>
      <Dust t={t} seed={51} x0={80} y0={380} w={920} h={1080} n={32} o={0.22} />
    </g>
  );
};

const HandSwitch: React.FC<{ t: number }> = ({ t }) => {
  const pull = easeOut(clamp((t - 4) / 16));
  return (
    <g transform={camT(540, 980, kf(t, [[0, 1.08], [75, 1.0]]))}>
      <rect x="-300" y="-300" width="1680" height="2520" fill="#0B171D" />
      <Glow x={780} y={620} r={520} o={0.32} kind="cool" />
      <path d="M 120 1180 L 180 760 Q 200 660 330 640 L 620 600 L 690 840 L 420 930 L 380 1320 Z" fill="#12343B" stroke="#050C11" strokeWidth="12" />
      <path d="M 600 690 Q 720 610 842 664 L 948 742 Q 996 786 964 832 L 912 884 Q 872 916 824 884 L 742 824 L 650 850 Z" fill="#E8D8BF" stroke="#050C11" strokeWidth="9" />
      <rect x="360" y="980" width="520" height="250" rx="26" fill="#24383E" stroke="#8FD9E8" strokeWidth="5" />
      <circle cx="620" cy="1105" r="92" fill="#071018" stroke="#5F7A80" strokeWidth="12" />
      <g transform={`translate(620 1105) rotate(${lerp(-32, 28, pull)})`}>
        <rect x="-18" y="-160" width="36" height="190" rx="18" fill="#D8D0B8" stroke="#050C11" strokeWidth="7" />
        <circle cx="0" cy="-164" r="42" fill="#F4B860" stroke="#050C11" strokeWidth="7" />
      </g>
      <text x="620" y="1300" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="6">MANUAL CONTROL</text>
    </g>
  );
};

const Boulders: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Moon t={t} id="s6" horizon={1030} />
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
      <Moon t={t} id="s7" horizon={1110} />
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
      <text x="640" y="980" fontFamily={FONT.ui} fontSize="34" fill={on ? '#8FD9E8' : '#F4B860'} letterSpacing="7">CONTACT LIGHT</text>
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

const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const a = poseAt(t, [
    { f: 0, p: { x: 540, y: 1390, scale: 0.82, yaw: 0.18, expr: 'neutral', glasses: 1, armR: { a: 16, b: -8 } } },
    { f: 18, p: { x: 540, y: 1380, scale: 0.86, yaw: 0, expr: 'cool', glasses: 1, armR: { a: 72, b: -14 }, handR: 'point' } },
  ]);
  return (
    <g>
      <Archive t={t} id="s10" end />
      <Hero look={ARCHIVIST} pose={a} shadow={0.5} rimId="rimR" />
      <g transform={`translate(540 520) scale(${0.92 + 0.08 * easeOut(clamp(t / 20))})`}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize="28" fill="#8FD9E8" letterSpacing="9">THE LAST 60 SECONDS</text>
        <text y="92" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="76" fill="#F4E9D2" letterSpacing="2">THE MOON IS NO LONGER</text>
        <text y="180" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="82" fill="#F4B860" letterSpacing="2">UNREACHABLE.</text>
        <rect x="-260" y="226" width="520" height="5" rx="2.5" fill="#8FD9E8" opacity="0.55" />
      </g>
    </g>
  );
};

export const S1: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(540, 900, kf(t, [[0, 1.35], [45, 1.08]]))}>
    <Archive t={t} id="s1" />
    <circle cx="540" cy="900" r="330" fill="#071018" stroke="#F4B860" strokeWidth="14" opacity="0.96" />
    <circle cx="540" cy="900" r="286" fill="none" stroke="#F4E9D2" strokeWidth="3" opacity="0.24" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const x = 540 + Math.cos(a) * 268;
      const y = 900 + Math.sin(a) * 268;
      return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 8 : 4} fill="#F4B860" opacity="0.75" />;
    })}
    <text x="540" y="965" textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="220" fill="#F4B860">20</text>
    <text x="540" y="1060" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">20 JUL 1969</text>
    <Glow x={540} y={900} r={480} o={0.18} />
  </g>
);

export const S2: React.FC<ShotProps> = ({ t }) => {
  const a = poseAt(t, [
    { f: 0, p: { x: 540, y: 1400, scale: 0.9, yaw: 0.28, expr: 'neutral', glasses: 1, armR: { a: 14, b: -8 } } },
    { f: 18, p: { x: 540, y: 1388, scale: 0.94, yaw: 0.12, expr: 'cool', glasses: 1, armR: { a: 88, b: -8 }, handR: 'point', look: 0.5 } },
  ]);
  return (
    <g>
      <Archive t={t} id="s2" />
      <rect x="140" y="330" width="800" height="730" rx="24" fill="#071018" stroke="#8FD9E8" strokeWidth="4" opacity="0.9" />
      <rect x="176" y="366" width="728" height="658" rx="12" fill="#0D222A" stroke="#F4B860" strokeWidth="2" />
      <text x="540" y="454" textAnchor="middle" fontFamily={FONT.ui} fontSize="30" fill="#8FD9E8" letterSpacing="8">ARCHIVE / 1969</text>
      <path d="M 250 940 L 830 470" stroke="#F4B860" strokeWidth="3" opacity="0.32" />
      <circle cx="540" cy="720" r="170" fill="none" stroke="#8FD9E8" strokeWidth="4" opacity="0.55" />
      <circle cx="540" cy="720" r="118" fill="#F4E9D2" opacity="0.9" />
      <circle cx="572" cy="686" r="24" fill="#A9BFC3" opacity="0.5" />
      <text x="540" y="988" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="58" fill="#F4E9D2">APOLLO 11</text>
      <Hero look={ARCHIVIST} pose={a} shadow={0.55} rimId="rimR" />
    </g>
  );
};

export const S3: React.FC<ShotProps> = ({ t }) => {
  const p = easeOut(clamp(t / 75));
  return (
    <g>
      <Moon t={t} id="s3" horizon={1120} />
      <Eagle x={540 + Math.sin(t / 18) * 16} y={lerp(470, 990, p)} s={1.15} tilt={Math.sin(t / 14) * 3} t={t} flame={0.72} />
      <path d="M 540 1080 L 540 1320" stroke="#8FD9E8" strokeWidth="3" strokeDasharray="12 16" opacity="0.4" />
      <text x="130" y="420" fontFamily={FONT.ui} fontSize="26" fill="#8FD9E8" letterSpacing="5">POWERED DESCENT</text>
      <g opacity={Math.floor(t / 6) % 2 ? 0.55 : 1}>
        <rect x="690" y="300" width="300" height="72" rx="12" fill="#3A1717" stroke="#FF5A4A" strokeWidth="3" />
        <circle cx="724" cy="336" r="12" fill="#FF5A4A" />
        <text x="754" y="348" fontFamily={FONT.ui} fontSize="26" fill="#FF5A4A" letterSpacing="4">1202 ALARM</text>
      </g>
    </g>
  );
};

export const S4: React.FC<ShotProps> = Console;

export const S5: React.FC<ShotProps> = HandSwitch;

export const S6: React.FC<ShotProps> = Boulders;

export const S7: React.FC<ShotProps> = DustPlume;

export const S8: React.FC<ShotProps> = Contact;

export const S9: React.FC<ShotProps> = Tranquility;

export const S10: React.FC<ShotProps> = EndCard;

export const shots = { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10 };
