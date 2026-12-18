import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  TIRE_PROFILE_OPTIONS,
  TIRE_RIM_OPTIONS,
  TIRE_WIDTH_OPTIONS,
  calculateTireSpec,
  formatRub,
} from '../data/shikData';
import type { AdhesiveMethod, TireInput } from '../types';
import { TireCrossSectionSvg } from '../components/TireCrossSectionSvg';

interface CalculatorPageProps {
  onOrderCalculated: (note: string, amount: number) => void;
}

const QUICK_PRESETS = [
  { label: '195/65 R15', w: 195, p: 65, r: 15, ev: false },
  { label: '225/50 R17', w: 225, p: 50, r: 17, ev: false },
  { label: '245/45 R19', w: 245, p: 45, r: 19, ev: false },
  { label: '265/45 R21 (EV)', w: 265, p: 45, r: 21, ev: true },
];

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onOrderCalculated,
}) => {
  const [staggered, setStaggered] = useState(false);
  const [isEv, setIsEv] = useState(false);
  const [method, setMethod] = useState<AdhesiveMethod>('self-adhesive');

  const [front, setFront] = useState<TireInput>({
    width: 225,
    profile: 50,
    rim: 17,
  });
  const [rear, setRear] = useState<TireInput>({
    width: 255,
    profile: 45,
    rim: 18,
  });

  const frontSpec = useMemo(() => calculateTireSpec(front, isEv), [front, isEv]);
  const rearSpec = useMemo(() => calculateTireSpec(rear, isEv), [rear, isEv]);

  const totalPrice = staggered
    ? frontSpec.unitPriceHalfSet + rearSpec.unitPriceHalfSet
    : frontSpec.unitPriceHalfSet * 2;

  const totalTapeLengthM = staggered
    ? (frontSpec.tapeLengthPerTireM * 2 + rearSpec.tapeLengthPerTireM * 2).toFixed(2)
    : (frontSpec.tapeLengthPerTireM * 4).toFixed(2);

  const summaryNote = staggered
    ? `Разноширокий подбор: Перед 2× ${front.width}/${front.profile} R${front.rim} (${frontSpec.kitName}, лента ${frontSpec.tapeWidthMm} мм, отступ ${frontSpec.shoulderMarginEachMm} мм) + Зад 2× ${rear.width}/${rear.profile} R${rear.rim} (${rearSpec.kitName}, лента ${rearSpec.tapeWidthMm} мм, отступ ${rearSpec.shoulderMarginEachMm} мм). Итого: ${formatRub(totalPrice)}`
    : `Подбор 4× ${front.width}/${front.profile} R${front.rim}: ${frontSpec.kitName}, лента ${frontSpec.tapeWidthMm} мм, отступ ${frontSpec.shoulderMarginEachMm} мм/сторона, длина окружности ${frontSpec.circumferenceMm} мм, вес ~${frontSpec.weightPerWheelG} г/колесо. Итого: ${formatRub(totalPrice)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#38BDF8] mb-2">
            Инженерный онлайн-подбор
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Калькулятор комплекта ШИК
          </h1>
          <p className="text-sm text-[#94A3B8] mt-2 max-w-2xl">
            Вычисляет длину окружности колеса, точную ширину ленты ППУ
            (145 / 170 / 195 / 225 мм), защитный буфер от плечевой зоны и вес
            материала на одно колесо.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_PRESETS.map((pr) => (
            <button
              key={pr.label}
              onClick={() => {
                setStaggered(false);
                setFront({ width: pr.w, profile: pr.p, rim: pr.r });
                setIsEv(pr.ev);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#131B29] border border-[#38BDF8]/18 text-xs text-[#CBD5E1] hover:text-white hover:border-[#38BDF8]/45 transition-colors tabular-nums cursor-pointer"
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Panel */}
        <div className="lg:col-span-5 shik-card rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Mode Switch */}
          <div>
            <p className="text-xs text-[#8E9BAE] mb-2.5">Конфигурация осей</p>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/15">
              <button
                onClick={() => setStaggered(false)}
                className={`py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  !staggered
                    ? 'bg-[#00B4FF] text-[#0B0F17]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                4 одинаковых
              </button>
              <button
                onClick={() => setStaggered(true)}
                className={`py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  staggered
                    ? 'bg-[#00B4FF] text-[#0B0F17]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Разноширокий (2+2)
              </button>
            </div>
          </div>

          {/* Front axle / all 4 selectors */}
          <TireSelectors
            title={staggered ? 'Передняя ось (2 колеса)' : 'Параметры шин (4 колеса)'}
            value={front}
            onChange={setFront}
          />

          {/* Rear axle selectors */}
          {staggered && (
            <div className="pt-4 border-t border-[#38BDF8]/12">
              <TireSelectors
                title="Задняя ось (2 колеса)"
                value={rear}
                onChange={setRear}
              />
            </div>
          )}

          {/* EV Series Toggle */}
          <label className="flex items-start gap-3 p-4 rounded-xl bg-[#0B0F17] border border-[#FACC15]/25 cursor-pointer hover:border-[#FACC15]/50 transition-colors">
            <input
              type="checkbox"
              checked={isEv}
              onChange={(e) => setIsEv(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#FACC15]"
            />
            <div>
              <span className="block text-sm font-semibold text-white">
                Электромобиль / гибрид (серия ШИК-EV)
              </span>
              <span className="block text-xs text-[#94A3B8] mt-0.5">
                Усиленная волна 24 мм (до −11 дБ) для Zeekr, LiXiang, Voyah,
                Tesla.
              </span>
            </div>
          </label>

          {/* Mounting visualization toggle */}
          <div>
            <p className="text-xs text-[#8E9BAE] mb-2">
              Метод крепления на схеме
            </p>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/15">
              <button
                onClick={() => setMethod('self-adhesive')}
                className={`py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  method === 'self-adhesive'
                    ? 'bg-[#10B981]/20 text-[#34D399]'
                    : 'text-[#8E9BAE] hover:text-white'
                }`}
              >
                Самоклейка B2C
              </button>
              <button
                onClick={() => setMethod('continental-stripe')}
                className={`py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  method === 'continental-stripe'
                    ? 'bg-[#FACC15]/20 text-[#FACC15]'
                    : 'text-[#8E9BAE] hover:text-white'
                }`}
              >
                Полосы Continental
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              setStaggered(false);
              setIsEv(false);
              setFront({ width: 225, profile: 50, rim: 17 });
              setRear({ width: 255, profile: 45, rim: 18 });
            }}
            className="inline-flex items-center gap-1.5 text-xs text-[#8E9BAE] hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Сбросить к популярному 225/50 R17
          </button>
        </div>

        {/* Result Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="shik-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#38BDF8]/15 pb-6 mb-6">
              <div>
                <p className="text-xs font-medium text-[#38BDF8] mb-1">
                  Рекомендованная конфигурация
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {staggered
                    ? `${frontSpec.kitName.split(' ')[0]} + ${rearSpec.kitName.split(' ')[0]}`
                    : frontSpec.kitName}
                </h2>
                <p className="text-xs text-[#8E9BAE] mt-1 font-mono tabular-nums">
                  {staggered
                    ? `Перед ${front.width}/${front.profile} R${front.rim} · Зад ${rear.width}/${rear.profile} R${rear.rim}`
                    : `Типоразмер ${front.width}/${front.profile} R${front.rim} · 4 колеса`}
                </p>
              </div>
              <div className="sm:text-right">
                <div className="text-xs text-[#8E9BAE]">Итоговая стоимость</div>
                <div className="font-mono text-3xl font-bold text-white tabular-nums mt-0.5">
                  {formatRub(totalPrice)}
                </div>
              </div>
            </div>

            {/* Primary engineering output metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              <MetricBox
                label="Ширина ленты"
                value={
                  staggered
                    ? `${frontSpec.tapeWidthMm} / ${rearSpec.tapeWidthMm} мм`
                    : `${frontSpec.tapeWidthMm} мм`
                }
                accent="neon"
              />
              <MetricBox
                label="Отступ от плеча"
                value={
                  staggered
                    ? `${frontSpec.shoulderMarginEachMm} / ${rearSpec.shoulderMarginEachMm} мм`
                    : `${frontSpec.shoulderMarginEachMm} мм`
                }
                accent="warn"
              />
              <MetricBox
                label="Длина окружности"
                value={`${frontSpec.circumferenceMm} мм`}
              />
              <MetricBox
                label="Вес на колесо"
                value={
                  staggered
                    ? `${frontSpec.weightPerWheelG} / ${rearSpec.weightPerWheelG} г`
                    : `~${frontSpec.weightPerWheelG} г`
                }
              />
            </div>

            {/* Live Tire Cross-Section SVG */}
            <div className="rounded-xl bg-[#0B0F17] border border-[#38BDF8]/12 p-4 sm:p-5 mb-6">
              <TireCrossSectionSvg
                tireWidthMm={front.width}
                tapeWidthMm={frontSpec.tapeWidthMm}
                marginEachMm={frontSpec.shoulderMarginEachMm}
                method={method}
                compact
              />
            </div>

            {/* Extra computed details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-t border-[#38BDF8]/12 pt-5 mb-6">
              <div className="flex justify-between sm:block">
                <span className="text-[#8E9BAE]">Перекрытие дорожки</span>
                <div className="font-mono text-white font-semibold tabular-nums mt-0.5">
                  ≈{frontSpec.coveragePercent}% плоской зоны
                </div>
              </div>
              <div className="flex justify-between sm:block">
                <span className="text-[#8E9BAE]">Длина ленты на комплект</span>
                <div className="font-mono text-white font-semibold tabular-nums mt-0.5">
                  {totalTapeLengthM} пог. м
                </div>
              </div>
              <div className="flex justify-between sm:block">
                <span className="text-[#8E9BAE]">Влияние на баланс</span>
                <div className="font-mono text-[#34D399] font-semibold mt-0.5">
                  Равномерно по окружности
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>
                  {frontSpec.marginWarning
                    ? 'Для максимального ресурса рекомендуется проверка отступа технологом'
                    : 'Защитный буфер в инженерной норме (15–30 мм), фаска 45°'}
                </span>
              </div>
              <button
                onClick={() => onOrderCalculated(summaryNote, totalPrice)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Оформить заказ
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TireSelectorsProps {
  title: string;
  value: TireInput;
  onChange: (next: TireInput) => void;
}

const TireSelectors: React.FC<TireSelectorsProps> = ({
  title,
  value,
  onChange,
}) => (
  <div className="space-y-3">
    <p className="text-xs font-semibold text-white">{title}</p>
    <div className="grid grid-cols-3 gap-3">
      <div>
        <label className="block text-[11px] text-[#8E9BAE] mb-1">
          Ширина, мм
        </label>
        <select
          value={value.width}
          onChange={(e) => onChange({ ...value, width: Number(e.target.value) })}
          className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3 py-2.5 text-sm font-mono text-white outline-none focus:border-[#00B4FF] cursor-pointer"
        >
          {TIRE_WIDTH_OPTIONS.map((w) => (
            <option key={w} value={w} className="bg-[#131B29]">
              {w}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-[11px] text-[#8E9BAE] mb-1">
          Профиль, %
        </label>
        <select
          value={value.profile}
          onChange={(e) =>
            onChange({ ...value, profile: Number(e.target.value) })
          }
          className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3 py-2.5 text-sm font-mono text-white outline-none focus:border-[#00B4FF] cursor-pointer"
        >
          {TIRE_PROFILE_OPTIONS.map((p) => (
            <option key={p} value={p} className="bg-[#131B29]">
              {p}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-[11px] text-[#8E9BAE] mb-1">
          Диаметр
        </label>
        <select
          value={value.rim}
          onChange={(e) => onChange({ ...value, rim: Number(e.target.value) })}
          className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3 py-2.5 text-sm font-mono text-white outline-none focus:border-[#00B4FF] cursor-pointer"
        >
          {TIRE_RIM_OPTIONS.map((r) => (
            <option key={r} value={r} className="bg-[#131B29]">
              R{r}
            </option>
          ))}
        </select>
      </div>
    </div>
  </div>
);

const MetricBox: React.FC<{
  label: string;
  value: string;
  accent?: 'neon' | 'warn';
}> = ({ label, value, accent }) => (
  <div className="rounded-xl bg-[#0B0F17] border border-[#38BDF8]/12 p-4">
    <div className="text-[11px] text-[#8E9BAE] mb-1">{label}</div>
    <div
      className={`font-mono text-base sm:text-lg font-bold tabular-nums ${
        accent === 'neon'
          ? 'text-[#38BDF8]'
          : accent === 'warn'
            ? 'text-[#FF7D5F]'
            : 'text-white'
      }`}
    >
      {value}
    </div>
  </div>
);
