import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Hero, Pose, basePose, LOOKS, KitDefs, SetDefs, FONT } from './engine';
import { CANVAS } from './engine/canvas';

// Render after changing the Archivist costume or acting range:
//   npx remotion still src/index.ts Cast out/cast.png

const Label: React.FC<{ x: number; y: number; text: string; color?: string }> = ({ x, y, text, color = '#F4E9D2' }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT.ui} fontSize="24" fill={color} letterSpacing="2">
    {text}
  </text>
);

const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });

const POSES: { name: string; p: Partial<Pose> }[] = [
  { name: 'CALM', p: { x: 250, y: 1370, scale: 0.72, yaw: 0.25, expr: 'neutral', glasses: 1, armR: { a: 18, b: -8 } } },
  { name: 'POINT', p: { x: 540, y: 1370, scale: 0.72, yaw: 0.35, expr: 'smug', glasses: 1, armR: { a: 92, b: -4 }, handR: 'point', look: 0.7 } },
  { name: 'WARN', p: { x: 830, y: 1370, scale: 0.72, yaw: -0.25, expr: 'worried', glasses: 1, armL: { a: 62, b: 28 }, armR: { a: 48, b: 18 } } },
  { name: 'REVEAL', p: { x: 250, y: 1790, scale: 0.58, yaw: 0.15, expr: 'cool', glasses: 1, armR: { a: 112, b: 18 }, armL: { a: -18, b: -12 } } },
  { name: 'IMPACT', p: { x: 540, y: 1790, scale: 0.58, yaw: -0.15, expr: 'shock', glasses: 1, armL: { a: 55, b: 35 }, armR: { a: 55, b: 35 } } },
  { name: 'RESOLVE', p: { x: 830, y: 1790, scale: 0.58, yaw: 0.1, expr: 'happy', glasses: 1, armL: { a: 24, b: -8 }, armR: { a: 24, b: -8 } } },
];

export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#071018' }}>
    <svg width={CANVAS.width} height={CANVAS.height} viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}>
      <KitDefs />
      <SetDefs />
      <defs>
        <linearGradient id="castbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#12343B" />
          <stop offset="55%" stopColor="#071018" />
          <stop offset="100%" stopColor="#10242A" />
        </linearGradient>
        <radialGradient id="castglow">
          <stop offset="0%" stopColor="#F4B860" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F4B860" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={CANVAS.width} height={CANVAS.height} fill="url(#castbg)" />
      <circle cx="540" cy="760" r="520" fill="url(#castglow)" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={70 + i * 118} y="180" width="3" height="1480" fill="#8FD9E8" opacity={i % 2 ? 0.08 : 0.16} />
      ))}
      <text x="540" y="120" textAnchor="middle" fontFamily={FONT.title} fontWeight="800" fontSize="52" fill="#F4E9D2" letterSpacing="4">
        THE ARCHIVIST
      </text>
      <text x="540" y="166" textAnchor="middle" fontFamily={FONT.ui} fontSize="22" fill="#F4B860" letterSpacing="5">
        LAST 60 CAST SHEET
      </text>
      {POSES.map((q) => (
        <g key={q.name}>
          <Hero look={LOOKS.archivist} pose={P(q.p)} shadow={0.55} rimId="rimR" />
          <Label x={q.p.x ?? 540} y={(q.p.y ?? 1400) + 190} text={q.name} color="#8FD9E8" />
        </g>
      ))}
      <text x="540" y="1880" textAnchor="middle" fontFamily={FONT.ui} fontSize="18" fill="#F4E9D2" opacity="0.55" letterSpacing="3">
        ORIGINAL FICTIONAL HOST · DEEP TEAL COAT · AMBER LINING · ROUND GLASSES
      </text>
    </svg>
  </AbsoluteFill>
);
