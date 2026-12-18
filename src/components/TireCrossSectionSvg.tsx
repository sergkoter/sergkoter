import React from 'react';
import type { AdhesiveMethod } from '../types';

interface TireCrossSectionSvgProps {
  tireWidthMm?: number;
  tapeWidthMm?: number;
  marginEachMm?: number;
  method?: AdhesiveMethod;
  compact?: boolean;
}

export const TireCrossSectionSvg: React.FC<TireCrossSectionSvgProps> = ({
  tireWidthMm = 225,
  tapeWidthMm = 170,
  marginEachMm = 27,
  method = 'self-adhesive',
  compact = false,
}) => {
  // Compute scaled SVG tape proportions inside a 320px flat inner liner region
  const ratio = Math.min(0.86, Math.max(0.55, tapeWidthMm / Math.max(tireWidthMm, 170)));
  const outerLeft = 92;
  const outerRight = 428;
  const flatSpan = outerRight - outerLeft; // 336px representing tire section
  const foamW = Math.round(flatSpan * ratio);
  const foamX = Math.round(260 - foamW / 2);
  const foamRight = foamX + foamW;
  const bevel = 14;

  // Generate sinusoidal wave top path facing tire cavity (downward in schematic)
  const waveCount = 12;
  const waveStep = (foamW - bevel * 2) / waveCount;
  const baseY = 144;
  const peakY = 166;

  let wavePath = `M ${foamX} 122 L ${foamRight} 122 L ${foamRight - bevel} ${baseY}`;
  for (let i = waveCount - 1; i >= 0; i--) {
    const xEnd = foamX + bevel + i * waveStep;
    const xMid = xEnd + waveStep / 2;
    wavePath += ` Q ${xMid} ${peakY} ${xEnd} ${baseY}`;
  }
  wavePath += ` Z`;

  // 5 parallel adhesive stripes for Continental method
  const stripePositions = [0.14, 0.32, 0.5, 0.68, 0.86].map((p) =>
    Math.round(foamX + foamW * p)
  );

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 520 260"
        className={`w-full h-auto select-none ${compact ? 'max-h-[215px]' : 'max-h-[260px]'}`}
        role="img"
        aria-label={`Схема поперечного разреза шины ${tireWidthMm} мм с лентой ШИК ${tapeWidthMm} мм и отступом ${marginEachMm} мм от плеча`}
      >
        <defs>
          <linearGradient id="tireRubber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#263144" />
            <stop offset="100%" stopColor="#131B29" />
          </linearGradient>
          <linearGradient id="foamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00B4FF" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="adhesiveGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#FACC15" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Subtle technical grid */}
        <line x1="20" y1="226" x2="500" y2="226" stroke="#38BDF8" strokeOpacity="0.12" strokeDasharray="3 4" />
        <line x1="260" y1="24" x2="260" y2="235" stroke="#38BDF8" strokeOpacity="0.14" strokeDasharray="4 4" />

        {/* Tire width dimension line (top) */}
        <line x1="56" y1="30" x2="464" y2="30" stroke="#8E9BAE" strokeWidth="1" />
        <line x1="56" y1="24" x2="56" y2="38" stroke="#8E9BAE" strokeWidth="1" />
        <line x1="464" y1="24" x2="464" y2="38" stroke="#8E9BAE" strokeWidth="1" />
        <rect x="200" y="18" width="120" height="22" rx="4" fill="#0B0F17" />
        <text x="260" y="33" textAnchor="middle" fill="#E2E8F0" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          Шина {tireWidthMm} мм
        </text>

        {/* Outer Tire Profile + Sidewalls */}
        <path
          d="M 76 226 C 48 164, 52 94, 96 68 L 424 68 C 468 94, 472 164, 444 226 L 414 226 C 436 172, 434 128, 404 114 L 116 114 C 86 128, 84 172, 106 226 Z"
          fill="url(#tireRubber)"
          stroke="#475569"
          strokeWidth="1.5"
        />

        {/* Tread grooves */}
        {[148, 204, 260, 316, 372].map((gx) => (
          <path
            key={gx}
            d={`M ${gx - 6} 68 L ${gx - 3} 82 L ${gx + 3} 82 L ${gx + 6} 68`}
            fill="#0B0F17"
            stroke="#334155"
            strokeWidth="0.7"
          />
        ))}

        {/* Steel belt layer */}
        <path
          d="M 102 98 L 418 98"
          stroke="#64748B"
          strokeWidth="2"
          strokeDasharray="6 3"
        />

        {/* Inner liner highlight line */}
        <path
          d="M 108 114 L 412 114"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />

        {/* Adhesive layer */}
        {method === 'self-adhesive' ? (
          <rect
            x={foamX}
            y="115"
            width={foamW}
            height="6"
            rx="1"
            fill="#10B981"
            fillOpacity="0.9"
          />
        ) : (
          <g>
            {stripePositions.map((sx) => (
              <rect
                key={sx}
                x={sx - 7}
                y="115"
                width="14"
                height="6"
                rx="1.5"
                fill="url(#adhesiveGlow)"
              />
            ))}
          </g>
        )}

        {/* SPG 2540 Acoustic Foam with 45° beveled edges */}
        <path
          d={wavePath}
          fill="url(#foamGrad)"
          stroke="#38BDF8"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Left & Right shoulder margin safe zone callouts */}
        <line x1={outerLeft + 10} y1="138" x2={foamX - 3} y2="138" stroke="#FF5A36" strokeWidth="1.5" />
        <line x1={outerLeft + 10} y1="131" x2={outerLeft + 10} y2="145" stroke="#FF5A36" strokeWidth="1.5" />
        <line x1={foamX - 3} y1="131" x2={foamX - 3} y2="145" stroke="#FF5A36" strokeWidth="1.5" />

        <line x1={foamRight + 3} y1="138" x2={outerRight - 10} y2="138" stroke="#FF5A36" strokeWidth="1.5" />
        <line x1={foamRight + 3} y1="131" x2={foamRight + 3} y2="145" stroke="#FF5A36" strokeWidth="1.5" />
        <line x1={outerRight - 10} y1="131" x2={outerRight - 10} y2="145" stroke="#FF5A36" strokeWidth="1.5" />

        <text
          x={(outerLeft + foamX) / 2 + 2}
          y="160"
          textAnchor="middle"
          fill="#FF7D5F"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {marginEachMm} мм
        </text>
        <text
          x={(foamRight + outerRight) / 2 - 2}
          y="160"
          textAnchor="middle"
          fill="#FF7D5F"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {marginEachMm} мм
        </text>

        {/* Tape width bracket below wave */}
        <line x1={foamX} y1="189" x2={foamRight} y2="189" stroke="#38BDF8" strokeWidth="1.4" />
        <line x1={foamX} y1="183" x2={foamX} y2="195" stroke="#38BDF8" strokeWidth="1.4" />
        <line x1={foamRight} y1="183" x2={foamRight} y2="195" stroke="#38BDF8" strokeWidth="1.4" />
        <text
          x="260"
          y="206"
          textAnchor="middle"
          fill="#38BDF8"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          Лента ШИК {tapeWidthMm} мм · фаска 45°
        </text>

        {/* Bottom adhesive caption */}
        <text
          x="260"
          y="246"
          textAnchor="middle"
          fill={method === 'self-adhesive' ? '#34D399' : '#FACC15'}
          fontSize="10.5"
          fontFamily="Manrope, sans-serif"
        >
          {method === 'self-adhesive'
            ? 'Клеевой слой: акрил на армирующей сетке + Антисиликон + Праймер'
            : 'Клеевая система Continental: 5 полос термостойкого ПУ-клея через гребёнку'}
        </text>

        {/* Left bevel pointer */}
        <text
          x={foamX - 8}
          y="129"
          textAnchor="end"
          fill="#94A3B8"
          fontSize="9.5"
          fontFamily="Manrope, sans-serif"
        >
          Буфер
        </text>
        <text
          x={foamRight + 8}
          y="129"
          textAnchor="start"
          fill="#94A3B8"
          fontSize="9.5"
          fontFamily="Manrope, sans-serif"
        >
          Буфер
        </text>
      </svg>
    </div>
  );
};
