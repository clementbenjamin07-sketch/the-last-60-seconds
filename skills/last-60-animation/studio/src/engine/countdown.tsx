import React from 'react';
import { clamp } from './anim';
import { CANVAS } from './canvas';
import { FONT } from './fonts';

export type Countdown = {
  start: number;
  end: number;
  critical?: number;
  time_basis?: 'dramatic_reconstruction' | 'documented';
  label?: string;
  outcome?: string;
};

const wrap = (text: string, max = 25): string[] => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if (!line) line = word;
    else if ((line + ' ' + word).length <= max) line += ' ' + word;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
};

/** The show's shared vertical timer, truth label, and sound-off caption system. */
export const Last60Overlay: React.FC<{
  f: number;
  fps: number;
  countdown?: Countdown;
  line?: string;
}> = ({ f, fps, countdown, line }) => {
  const elapsed = f / fps;
  const span = countdown ? Math.max(0.001, countdown.start - countdown.end) : 1;
  const remaining = countdown ? clamp(countdown.start - elapsed, countdown.end, countdown.start) : 0;
  const progress = countdown ? clamp((countdown.start - remaining) / span) : 0;
  const critical = !!countdown && remaining <= (countdown.critical ?? 5);
  const done = !!countdown && remaining <= countdown.end + 0.001;
  const color = done ? '#8FD9E8' : critical ? '#FF5A4A' : '#F4B860';
  const digits = done ? '00' : String(Math.ceil(remaining)).padStart(2, '0');
  const label = countdown?.label ?? (countdown?.time_basis === 'documented' ? 'DOCUMENTED COUNTDOWN' : 'DRAMATIC RECONSTRUCTION');
  const captions = wrap(line ?? '', 27);
  const cx = 906;
  const cy = 214;
  const r = 76;

  return (
    <svg
      width={CANVAS.width}
      height={CANVAS.height}
      viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id="l60caption" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071018" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#071018" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {/* Brand and truth label */}
      <g transform="translate(76 126)">
        <rect x="-18" y="-34" width="470" height="98" rx="12" fill="#071018" opacity="0.58" />
        <rect x="-18" y="-34" width="7" height="98" rx="3" fill="#F4B860" />
        <text x="10" y="8" fontFamily={FONT.title} fontWeight="800" fontSize="38" fill="#F4E9D2" letterSpacing="2">
          THE LAST 60 SECONDS
        </text>
        <text x="12" y="44" fontFamily={FONT.ui} fontSize="20" fill="#8FD9E8" letterSpacing="3">
          {label}
        </text>
      </g>

      {countdown ? (
        <g>
          {/* Countdown dial */}
          <circle cx={cx} cy={cy} r={r} fill="#071018" opacity="0.76" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F4E9D2" strokeWidth="4" opacity="0.28" />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={2 * Math.PI * r}
            strokeDashoffset={2 * Math.PI * r * progress}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
          <text x={cx} y={cy + 18} textAnchor="middle" fontFamily={FONT.ui} fontWeight="700" fontSize="62" fill={color}>
            {digits}
          </text>
          <text x={cx} y={cy + 52} textAnchor="middle" fontFamily={FONT.ui} fontSize="18" fill="#F4E9D2" letterSpacing="4">
            {done ? countdown.outcome ?? 'MOMENT' : 'SECONDS'}
          </text>

          {/* Vertical archive rail */}
          <rect x="1002" y="340" width="5" height="980" rx="2.5" fill="#F4E9D2" opacity="0.16" />
          <rect x="1002" y="340" width="5" height={980 * (1 - progress)} rx="2.5" fill={color} opacity="0.9" />
          {Array.from({ length: 11 }).map((_, i) => {
            const y = 340 + i * 98;
            const passed = i / 10 >= progress;
            return <rect key={i} x={i % 5 === 0 ? 982 : 990} y={y} width={i % 5 === 0 ? 25 : 17} height="4" rx="2" fill={passed ? color : '#F4E9D2'} opacity={passed ? 0.8 : 0.2} />;
          })}
        </g>
      ) : null}

      {/* Captions: three lines maximum, kept above the lowest platform controls. */}
      {captions.length ? (
        <g>
          <rect x="58" y="1398" width="964" height="238" rx="24" fill="url(#l60caption)" />
          <rect x="86" y="1432" width="6" height={captions.length * 58} rx="3" fill="#F4B860" opacity="0.9" />
          {captions.map((text, i) => (
            <text
              key={i}
              x="116"
              y={1472 + i * 58}
              fontFamily={FONT.title}
              fontWeight="700"
              fontSize="44"
              fill="#F4E9D2"
              style={{ paintOrder: 'stroke' }}
              stroke="#071018"
              strokeWidth="8"
            >
              {text}
            </text>
          ))}
        </g>
      ) : null}
    </svg>
  );
};
