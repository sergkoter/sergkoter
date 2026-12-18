import React, { useState } from 'react';
import { FREQUENCY_DATA } from '../data/shikData';

export const AcousticChartSvg: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(4); // Peak 220 Hz selected by default
  const active = FREQUENCY_DATA[activeIndex];

  const width = 760;
  const height = 290;
  const padL = 50;
  const padR = 24;
  const padT = 26;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const minDb = 48;
  const maxDb = 80;

  const getX = (i: number) => padL + (i / (FREQUENCY_DATA.length - 1)) * plotW;
  const getY = (db: number) =>
    padT + ((maxDb - db) / (maxDb - minDb)) * plotH;

  const toPath = (key: 'stock' | 'universal150' | 'shik') =>
    FREQUENCY_DATA.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt[key]).toFixed(1)}`).join(' ');

  const areaBetween = () => {
    const top = FREQUENCY_DATA.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.stock).toFixed(1)}`).join(' ');
    const bottom = [...FREQUENCY_DATA]
      .reverse()
      .map((pt, i) => {
        const idx = FREQUENCY_DATA.length - 1 - i;
        return `L ${getX(idx).toFixed(1)} ${getY(pt.shik).toFixed(1)}`;
      })
      .join(' ');
    return `${top} ${bottom} Z`;
  };

  const yTicks = [50, 58, 66, 74, 80];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 text-xs text-[#CBD5E1]">
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#FF5A36] inline-block" />
            Штатная шина (До)
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#94A3B8] border-t border-dashed border-[#94A3B8] inline-block" />
            Универсальная лента 150 мм
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-0.5 bg-[#00B4FF] inline-block" />
            Комплект ШИК (После)
          </span>
        </div>
        <div className="font-mono text-xs tabular-nums text-[#8E9BAE]">
          Частота: <span className="text-white">{active.freq}</span>
          {' · '}
          Разница:{' '}
          <span className="text-[#38BDF8] font-semibold">
            {(active.shik - active.stock).toFixed(1)} дБ
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label="График снижения уровня шума шины от 63 Гц до 2 кГц"
        >
          <defs>
            <linearGradient id="deltaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00B4FF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#00B4FF" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Horizontal grid & Y-axis labels */}
          {yTicks.map((db) => {
            const y = getY(db);
            return (
              <g key={db}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="#38BDF8"
                  strokeOpacity="0.1"
                />
                <text
                  x={padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#8E9BAE"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {db}
                </text>
              </g>
            );
          })}

          <text
            x="16"
            y={padT + plotH / 2}
            fill="#8E9BAE"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            transform={`rotate(-90 16 ${padT + plotH / 2})`}
            textAnchor="middle"
          >
            дБ (SPL)
          </text>

          {/* Highlighted 200-250 Hz cavity resonance band */}
          <rect
            x={getX(3)}
            y={padT}
            width={getX(5) - getX(3)}
            height={plotH}
            fill="#38BDF8"
            fillOpacity="0.07"
          />
          <text
            x={getX(4)}
            y={padT - 8}
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="10.5"
            fontFamily="Manrope, sans-serif"
            fontWeight="600"
          >
            Зона резонанса 200–250 Гц
          </text>

          {/* Attenuation shaded delta */}
          <path d={areaBetween()} fill="url(#deltaFill)" />

          {/* Curves */}
          <path
            d={toPath('stock')}
            fill="none"
            stroke="#FF5A36"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={toPath('universal150')}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.6"
            strokeDasharray="5 5"
          />
          <path
            d={toPath('shik')}
            fill="none"
            stroke="#00B4FF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active vertical hairline */}
          <line
            x1={getX(activeIndex)}
            y1={padT}
            x2={getX(activeIndex)}
            y2={padT + plotH}
            stroke="#38BDF8"
            strokeOpacity="0.5"
            strokeDasharray="3 3"
          />

          {/* Interactive points */}
          {FREQUENCY_DATA.map((pt, i) => {
            const x = getX(i);
            const isSel = i === activeIndex;
            return (
              <g
                key={pt.hz}
                className="cursor-pointer"
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveIndex(i)}
              >
                <rect
                  x={x - 22}
                  y={padT}
                  width="44"
                  height={plotH + 30}
                  fill="transparent"
                />
                <circle
                  cx={x}
                  cy={getY(pt.stock)}
                  r={isSel ? 5.5 : 3}
                  fill="#FF5A36"
                  stroke="#0B0F17"
                  strokeWidth="1.5"
                />
                <circle
                  cx={x}
                  cy={getY(pt.shik)}
                  r={isSel ? 5.5 : 3}
                  fill="#00B4FF"
                  stroke="#0B0F17"
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={height - 14}
                  textAnchor="middle"
                  fill={isSel ? '#F8FAFC' : '#8E9BAE'}
                  fontWeight={isSel ? '600' : '400'}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pt.freq.replace(' Гц', '')}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected point readout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#38BDF8]/15 pt-4 text-sm">
        <div>
          <span className="font-mono text-white font-semibold tabular-nums">
            {active.freq}
          </span>
          <span className="mx-2 text-[#8E9BAE]">·</span>
          <span className="text-[#CBD5E1]">{active.note}</span>
        </div>
        <div className="flex items-center gap-5 font-mono text-xs tabular-nums shrink-0">
          <span className="text-[#FF7D5F]">До: {active.stock.toFixed(1)} дБ</span>
          <span className="text-[#94A3B8]">150 мм: {active.universal150.toFixed(1)} дБ</span>
          <span className="text-[#38BDF8] font-semibold">ШИК: {active.shik.toFixed(1)} дБ</span>
        </div>
      </div>
    </div>
  );
};
