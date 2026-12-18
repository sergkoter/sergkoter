import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import {
  CORE_KITS,
  IMAGES,
  MARKETPLACES,
  NOISE_SCENARIOS,
  PARTNER_CENTERS,
  formatRub,
} from '../data/shikData';
import type {
  AdhesiveMethod,
  PageId,
  ProductItem,
} from '../types';
import { ShikImage } from '../components/ShikImage';
import { TireCrossSectionSvg } from '../components/TireCrossSectionSvg';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (product: ProductItem) => void;
  onOpenCallback: (presetNote?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onAddToCart,
  onOpenCallback,
}) => {
  const [scenarioId, setScenarioId] = useState(NOISE_SCENARIOS[0].id);
  const [crossMethod, setCrossMethod] = useState<AdhesiveMethod>('self-adhesive');
  const [selectedCity, setSelectedCity] = useState<string>('Все');

  const scenario =
    NOISE_SCENARIOS.find((s) => s.id === scenarioId) ?? NOISE_SCENARIOS[0];
  const standardKits = CORE_KITS.filter((k) => k.code !== 'EV');
  const evKit = CORE_KITS.find((k) => k.code === 'EV')!;

  const cities = ['Все', ...Array.from(new Set(PARTNER_CENTERS.map((p) => p.city)))];
  const filteredCenters =
    selectedCity === 'Все'
      ? PARTNER_CENTERS
      : PARTNER_CENTERS.filter((p) => p.city === selectedCity);

  return (
    <div className="space-y-24 pb-24">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#38BDF8] mb-5">
              B2C-комплекты по РФ · B2B-рулоны для шинных сетей
            </p>
            <h1
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Инженерное шумопоглощение шин с расчётом под деформации протектора
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl mb-8">
              Снижение полостного резонансного гула (200–250 Гц) на{' '}
              <span className="text-white font-semibold tabular-nums">9–11 дБ</span>{' '}
              — до 50% тише в салоне. В отличие от универсальных узких лент
              150 мм, комплекты ШИК выпускаются в 4 точных размерах под ширину
              вашей шины с фаской 45° и буферным отступом от плеча.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => onNavigate('calculator')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Подобрать комплект в калькуляторе
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('b2b')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#38BDF8]/30 text-white hover:bg-[#131B29] font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Оптовые поставки для СТО
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#38BDF8]/18 bg-[#131B29] min-h-[300px] sm:min-h-[380px]">
            <ShikImage
              src={IMAGES.heroTire}
              alt="Поперечный разрез шины с акустическим волновым ППУ ШИК"
              className="w-full h-full object-cover"
              fallbackTitle="ШИК SPG 2540 Волна"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/90 via-[#0B0F17]/20 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#38BDF8] font-medium mb-1">
                  Ретикулированный ППУ SPG 2540
                </p>
                <p className="text-sm text-white font-semibold">
                  Волна 20 / 24 мм · фаска 45° · монтаж без нагрева
                </p>
              </div>
              <div className="font-mono tabular-nums text-right">
                <div className="text-2xl font-bold text-[#38BDF8]">−9…11 дБ</div>
                <div className="text-xs text-[#94A3B8]">пик 220 Гц</div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column specs strip below hero split */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#38BDF8]/15 border border-[#38BDF8]/15 rounded-xl overflow-hidden mt-10">
          {[
            { value: '145 / 170 / 195 / 225 мм', label: 'Точная сетка ширин лент' },
            { value: '15–30 мм', label: 'Демпферный отступ от плеча' },
            { value: '−45…+110 °C', label: 'Температурная стабильность' },
            { value: 'от 4 600 ₽', label: 'Готовый комплект на 4 колеса' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0E1420] px-5 py-5 flex flex-col justify-between"
            >
              <div className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-[#8E9BAE] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* NOISE COMPARISON & TIRE CROSS-SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#38BDF8] mb-2">
              Акустическая физика и геометрия монтажа
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Сравнение шума «До и После» и защитная геометрия кромки
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#131B29] border border-[#38BDF8]/15">
            {NOISE_SCENARIOS.map((s) => (
              <button
                key={s.id}
                onClick={() => setScenarioId(s.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenarioId === s.id
                    ? 'bg-[#00B4FF] text-[#0B0F17]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Before / After dB Widget */}
          <div className="lg:col-span-5 shik-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">
                  {scenario.label}
                </h3>
                <span className="font-mono text-sm font-semibold text-[#10B981] tabular-nums">
                  {scenario.deltaDb} дБ
                </span>
              </div>

              <div className="space-y-6">
                {/* BEFORE bar */}
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#CBD5E1] font-medium">
                      Штатная шина (До установки)
                    </span>
                    <span className="font-mono text-[#FF5A36] font-semibold tabular-nums">
                      {scenario.beforeDb} дБ
                    </span>
                  </div>
                  <div className="h-3.5 rounded-full bg-[#0B0F17] overflow-hidden border border-white/5">
                    <div
                      className="h-full rounded-full bg-[#FF5A36] transition-all duration-300"
                      style={{ width: `${Math.min(100, (scenario.beforeDb / 85) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* AFTER bar */}
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#CBD5E1] font-medium">
                      С комплектом ШИК (После)
                    </span>
                    <span className="font-mono text-[#38BDF8] font-semibold tabular-nums">
                      {scenario.afterDb} дБ
                    </span>
                  </div>
                  <div className="h-3.5 rounded-full bg-[#0B0F17] overflow-hidden border border-white/5">
                    <div
                      className="h-full rounded-full bg-[#00B4FF] transition-all duration-300"
                      style={{ width: `${Math.min(100, (scenario.afterDb / 85) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#8E9BAE] leading-relaxed mt-6 pt-5 border-t border-[#38BDF8]/12">
                {scenario.note}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Диапазон замера: 200–250 Гц</span>
              <button
                onClick={() => onNavigate('technology')}
                className="text-[#38BDF8] hover:text-white font-medium transition-colors cursor-pointer"
              >
                Смотреть график частот →
              </button>
            </div>
          </div>

          {/* Interactive SVG Cross-section */}
          <div className="lg:col-span-7 shik-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-semibold text-white">
                  Схема разреза шины 225/50 R17
                </h3>
                <p className="text-xs text-[#8E9BAE]">
                  Кромки 45° и буфер 15–30 мм предотвращают отрыв в поворотах
                </p>
              </div>
              <div className="flex gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/15">
                <button
                  onClick={() => setCrossMethod('self-adhesive')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    crossMethod === 'self-adhesive'
                      ? 'bg-[#10B981]/20 text-[#34D399]'
                      : 'text-[#8E9BAE] hover:text-white'
                  }`}
                >
                  Самоклейка B2C
                </button>
                <button
                  onClick={() => setCrossMethod('continental-stripe')}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    crossMethod === 'continental-stripe'
                      ? 'bg-[#FACC15]/20 text-[#FACC15]'
                      : 'text-[#8E9BAE] hover:text-white'
                  }`}
                >
                  B2B · Continental
                </button>
              </div>
            </div>

            <TireCrossSectionSvg
              tireWidthMm={225}
              tapeWidthMm={170}
              marginEachMm={27}
              method={crossMethod}
            />
          </div>
        </div>
      </section>

      {/* CORE 4 KITS + SPECIAL EV SERIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#38BDF8] mb-2">
              Линейка на 4 колеса
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Базовые конфигурации ШИК
            </h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="text-sm font-medium text-[#38BDF8] hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            Открыть полный каталог
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {standardKits.map((kit) => (
            <div
              key={kit.id}
              className="shik-card shik-card-hover rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-[#0B0F17] overflow-hidden border-b border-[#38BDF8]/10">
                  <ShikImage
                    src={kit.image}
                    alt={kit.name}
                    className="w-full h-full object-cover"
                    fallbackTitle={kit.name}
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#8E9BAE] mb-1.5 tabular-nums">
                    Шины {kit.tireWidthRange} · Лента {kit.tapeWidthMm} мм
                  </p>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {kit.name}
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                    {kit.subtitle}
                  </p>
                  <div className="text-xs text-[#8E9BAE] space-y-1 border-t border-[#38BDF8]/10 pt-3">
                    <div className="flex justify-between">
                      <span>Отступ от плеча</span>
                      <span className="font-mono text-[#CBD5E1] tabular-nums">
                        {kit.marginMm.replace(' на сторону', '')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Вес на колесо</span>
                      <span className="font-mono text-[#CBD5E1] tabular-nums">
                        {kit.weightPerWheel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-lg font-bold text-white tabular-nums">
                    {formatRub(kit.price)}
                  </div>
                  <div className="text-[11px] text-[#8E9BAE]">за 4 колеса</div>
                </div>
                <button
                  onClick={() => onAddToCart(kit)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  В корзину
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Special EV Series Feature Band */}
        <div className="mt-6 rounded-2xl overflow-hidden border border-[#FACC15]/30 bg-[#131B29] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 min-h-[240px] relative overflow-hidden">
            <ShikImage
              src={evKit.image}
              alt="Электромобиль с усиленной серией ШИК-EV"
              className="w-full h-full object-cover"
              fallbackTitle="ШИК-EV"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#131B29]/90 hidden lg:block" />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#FACC15] mb-2">
              Спецсерия для электромобилей и гибридов
            </p>
            <h3 className="text-2xl font-bold text-white mb-3">
              {evKit.name} — усиленная волна 24 мм
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-2xl mb-5">
              Создан для Zeekr, LiXiang, Voyah, Tesla и других тяжёлых EV/PHEV
              массой 2,4–2,9 т. Усиленная армирующая сетка и двухплотностной ППУ
              убирают до −11 дБ гула колёсных арок в тихом салоне без ДВС.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FACC15]/20 pt-5">
              <div className="flex flex-wrap items-baseline gap-5 font-mono tabular-nums">
                <span className="text-2xl font-bold text-[#FACC15]">
                  {formatRub(evKit.price)}
                </span>
                <span className="text-xs text-[#CBD5E1]">
                  235–305 мм · до 270 км/ч · −11 дБ
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onAddToCart(evKit)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#FDE047] text-[#0B0F17] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Добавить ШИК-EV
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARKETPLACES + PARTNER CENTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium text-[#38BDF8] mb-2">
            Официальные каналы продаж
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Где купить в 1 клик и установить
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {MARKETPLACES.map((mp) => (
            <a
              key={mp.id}
              href={mp.url}
              target="_blank"
              rel="noreferrer"
              className="shik-card shik-card-hover rounded-xl p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-base font-bold"
                    style={{ color: mp.accent }}
                  >
                    {mp.name}
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#8E9BAE] group-hover:text-white transition-colors" />
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {mp.tagline}
                </p>
              </div>
              <span className="mt-4 text-xs font-medium text-white group-hover:text-[#38BDF8] transition-colors">
                Перейти на витрину →
              </span>
            </a>
          ))}
        </div>

        {/* Partner Centers Map & Directory */}
        <div className="shik-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Сертифицированные шиномонтажи-партнёры
              </h3>
              <p className="text-xs text-[#8E9BAE] mt-1">
                Установка «под ключ» по стандарту ШИК с сохранением гарантии
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCity(c)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCity === c
                      ? 'bg-[#00B4FF] text-[#0B0F17]'
                      : 'bg-[#0B0F17] text-[#94A3B8] hover:text-white border border-[#38BDF8]/15'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Clean Schematic Map of Russia Hubs */}
            <div className="lg:col-span-5 rounded-xl bg-[#0B0F17] border border-[#38BDF8]/15 p-5 flex flex-col justify-between">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-auto max-h-[230px]"
                role="img"
                aria-label="Схема присутствия партнёрских шинных центров ШИК в России"
              >
                {/* Stylized geometric landmass outline */}
                <path
                  d="M 8 34 L 22 18 L 46 22 L 66 20 L 88 28 L 94 48 L 80 68 L 62 72 L 42 66 L 24 80 L 10 66 Z"
                  fill="#131B29"
                  stroke="#38BDF8"
                  strokeOpacity="0.22"
                  strokeWidth="0.8"
                />
                {/* Route lines */}
                <polyline
                  points="18,26 24,44 41,50 56,48 74,56"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.3"
                  strokeDasharray="2 2"
                  strokeWidth="0.7"
                />
                <line
                  x1="24"
                  y1="44"
                  x2="21"
                  y2="74"
                  stroke="#38BDF8"
                  strokeOpacity="0.3"
                  strokeDasharray="2 2"
                  strokeWidth="0.7"
                />
                {PARTNER_CENTERS.map((p) => {
                  const active =
                    selectedCity === 'Все' || selectedCity === p.city;
                  return (
                    <g
                      key={p.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedCity(p.city)}
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={active ? 3.2 : 2.1}
                        fill={active ? '#00B4FF' : '#475569'}
                        stroke="#0B0F17"
                        strokeWidth="0.8"
                      />
                      <text
                        x={p.x}
                        y={p.y - 5}
                        textAnchor="middle"
                        fill={active ? '#F8FAFC' : '#64748B'}
                        fontSize="4.2"
                        fontFamily="Manrope, sans-serif"
                        fontWeight={active ? '600' : '400'}
                      >
                        {p.city === 'Санкт-Петербург'
                          ? 'СПб'
                          : p.city === 'Екатеринбург'
                            ? 'Екб'
                            : p.city === 'Новосибирск'
                              ? 'Нск'
                              : p.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="flex items-center justify-between text-xs text-[#8E9BAE] border-t border-[#38BDF8]/12 pt-3 mt-3">
                <span>Отгрузка СДЭК / Boxberry в 2 800+ ПВЗ</span>
                <button
                  onClick={() =>
                    onOpenCallback('Хочу стать партнёрским шинным центром ШИК')
                  }
                  className="text-[#38BDF8] hover:text-white font-medium cursor-pointer"
                >
                  Стать партнёром →
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#38BDF8]/12">
              {filteredCenters.map((center) => (
                <div
                  key={center.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      {center.name}
                    </div>
                    <p className="text-xs text-[#8E9BAE] mt-0.5 pl-5.5">
                      {center.city}, {center.address} · {center.hours}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 pl-5.5 sm:pl-0 shrink-0">
                    <span className="text-xs text-[#94A3B8] hidden xl:inline">
                      {center.services}
                    </span>
                    <button
                      onClick={() =>
                        onOpenCallback(
                          `Запись на монтаж ШИК: ${center.city}, ${center.name}`
                        )
                      }
                      className="text-xs font-medium text-[#38BDF8] hover:text-white whitespace-nowrap cursor-pointer"
                    >
                      Записаться →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
