import React, { useMemo, useState } from 'react';
import { Check, Plus, Truck } from 'lucide-react';
import {
  ALL_CATALOG_PRODUCTS,
  CORE_KITS,
  DELIVERY_CITIES,
  formatRub,
} from '../data/shikData';
import type { KitCode, ProductFormat, ProductItem, VehicleCategory } from '../types';
import { ShikImage } from '../components/ShikImage';

interface CatalogPageProps {
  onAddToCart: (product: ProductItem) => void;
  onOpenCallback: (presetNote?: string) => void;
}

const WIDTH_FILTERS = [
  { id: 'all', label: 'Любая ширина', min: 0, max: 999 },
  { id: '175-195', label: '175–195 мм', min: 175, max: 195 },
  { id: '205-225', label: '205–225 мм', min: 205, max: 225 },
  { id: '235-255', label: '235–255 мм', min: 235, max: 255 },
  { id: '265-315', label: '265–315 мм', min: 265, max: 315 },
];

export const CatalogPage: React.FC<CatalogPageProps> = ({
  onAddToCart,
  onOpenCallback,
}) => {
  const [selectedKitCode, setSelectedKitCode] = useState<KitCode>('M');
  const [deliveryCityIdx, setDeliveryCityIdx] = useState(0);
  const [widthFilter, setWidthFilter] = useState('all');
  const [rimFilter, setRimFilter] = useState<number | 'all'>('all');
  const [vehicleFilter, setVehicleFilter] = useState<VehicleCategory | 'all'>('all');
  const [formatFilter, setFormatFilter] = useState<ProductFormat | 'all'>('all');

  const activeKit =
    CORE_KITS.find((k) => k.code === selectedKitCode) ?? CORE_KITS[1];
  const delivery = DELIVERY_CITIES[deliveryCityIdx];

  const filteredProducts = useMemo(() => {
    const wRange = WIDTH_FILTERS.find((w) => w.id === widthFilter) ?? WIDTH_FILTERS[0];
    return ALL_CATALOG_PRODUCTS.filter((p) => {
      if (formatFilter !== 'all' && p.format !== formatFilter) return false;
      if (vehicleFilter !== 'all' && !p.vehicles.includes(vehicleFilter)) return false;
      if (
        widthFilter !== 'all' &&
        (p.widthMax < wRange.min || p.widthMin > wRange.max)
      ) {
        return false;
      }
      if (rimFilter !== 'all' && (rimFilter < p.rimMin || rimFilter > p.rimMax)) {
        return false;
      }
      return true;
    });
  }, [widthFilter, rimFilter, vehicleFilter, formatFilter]);

  const resetFilters = () => {
    setWidthFilter('all');
    setRimFilter('all');
    setVehicleFilter('all');
    setFormatFilter('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-14">
      <div>
        <p className="text-xs font-medium text-[#38BDF8] mb-2">
          Каталог и конфигуратор коробки
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Комплекты ШИК и оптовые рулоны
        </h1>
      </div>

      {/* Featured Interactive Kit Configurator Card */}
      <section className="shik-card rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 bg-[#0B0F17] relative min-h-[280px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#38BDF8]/15">
          <ShikImage
            src={activeKit.image}
            alt={activeKit.name}
            className="w-full h-full object-cover"
            fallbackTitle={activeKit.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/85 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#CBD5E1] font-mono tabular-nums">
            <span>Лента {activeKit.tapeWidthMm} мм</span>
            <span>Шины {activeKit.tireWidthRange}</span>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/15">
                {CORE_KITS.map((k) => (
                  <button
                    key={k.id}
                    onClick={() => setSelectedKitCode(k.code as KitCode)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedKitCode === k.code
                        ? k.code === 'EV'
                          ? 'bg-[#FACC15] text-[#0B0F17]'
                          : 'bg-[#00B4FF] text-[#0B0F17]'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    ШИК-{k.code}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#8E9BAE]">В наличии · отправка за 24 ч</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">
              {activeKit.name}
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
              {activeKit.description}
            </p>

            {/* Box contents */}
            <div className="border-t border-[#38BDF8]/12 pt-4 mb-5">
              <h3 className="text-xs font-semibold text-white mb-3">
                Состав коробки ({activeKit.priceUnit})
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {activeKit.boxContents.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[#CBD5E1] leading-relaxed"
                  >
                    <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery calculator */}
            <div className="rounded-xl bg-[#0B0F17] border border-[#38BDF8]/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <div>
                  <label
                    htmlFor="delivery-city"
                    className="block text-[11px] text-[#8E9BAE]"
                  >
                    Расчёт доставки СДЭК / Boxberry
                  </label>
                  <select
                    id="delivery-city"
                    value={deliveryCityIdx}
                    onChange={(e) => setDeliveryCityIdx(Number(e.target.value))}
                    className="bg-transparent text-sm text-white font-medium outline-none cursor-pointer pr-4"
                  >
                    {DELIVERY_CITIES.map((d, i) => (
                      <option
                        key={d.city}
                        value={i}
                        className="bg-[#131B29] text-white"
                      >
                        {d.city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="text-xs font-mono tabular-nums space-y-1 sm:text-right">
                <div className="text-[#CBD5E1]">
                  СДЭК: {delivery.cdekDays} ·{' '}
                  <span className="text-white">{formatRub(delivery.cdekPrice)}</span>
                </div>
                <div className="text-[#8E9BAE]">
                  Boxberry: {delivery.boxberryDays} · {formatRub(delivery.boxberryPrice)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#38BDF8]/12">
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {formatRub(activeKit.price)}
              </div>
              <div className="text-xs text-[#8E9BAE]">
                с учётом фаски 45° и полного набора химии
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  onOpenCallback(
                    `Консультация по ${activeKit.name} (${activeKit.tireWidthRange})`
                  )
                }
                className="px-4 py-3 rounded-lg border border-[#38BDF8]/25 text-xs font-medium text-white hover:bg-[#192334] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Уточнить совместимость
              </button>
              <button
                onClick={() => onAddToCart(activeKit)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Оформить заказ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 shik-card rounded-2xl p-6 space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Фильтры</h2>
            <button
              onClick={resetFilters}
              className="text-xs text-[#38BDF8] hover:text-white cursor-pointer"
            >
              Сбросить
            </button>
          </div>

          {/* Format filter */}
          <div>
            <p className="text-xs text-[#8E9BAE] mb-2.5">Формат поставки</p>
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'all', label: 'Все позиции' },
                { id: 'b2c', label: 'Готовый набор B2C' },
                { id: 'b2b', label: 'Оптовый рулон B2B' },
                { id: 'service', label: 'Установка под ключ' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() =>
                    setFormatFilter(opt.id as ProductFormat | 'all')
                  }
                  className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    formatFilter === opt.id
                      ? 'bg-[#00B4FF]/18 text-[#38BDF8] border border-[#38BDF8]/40'
                      : 'text-[#CBD5E1] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Width filter */}
          <div>
            <p className="text-xs text-[#8E9BAE] mb-2.5">Ширина профиля шины</p>
            <div className="flex flex-col gap-1.5">
              {WIDTH_FILTERS.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWidthFilter(w.id)}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                    widthFilter === w.id
                      ? 'bg-[#00B4FF]/18 text-[#38BDF8] border border-[#38BDF8]/40'
                      : 'text-[#CBD5E1] hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vehicle filter */}
          <div>
            <p className="text-xs text-[#8E9BAE] mb-2.5">Тип автомобиля</p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'all', label: 'Все' },
                { id: 'sedan', label: 'Седан' },
                { id: 'suv', label: 'SUV' },
                { id: 'ev', label: 'EV / Гибрид' },
              ].map((v) => (
                <button
                  key={v.id}
                  onClick={() =>
                    setVehicleFilter(v.id as VehicleCategory | 'all')
                  }
                  className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    vehicleFilter === v.id
                      ? 'bg-[#00B4FF]/18 text-[#38BDF8] border border-[#38BDF8]/40'
                      : 'bg-[#0B0F17] text-[#94A3B8] hover:text-white border border-[#38BDF8]/12'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Rim diameter */}
          <div>
            <p className="text-xs text-[#8E9BAE] mb-2.5">Диаметр диска</p>
            <select
              value={rimFilter}
              onChange={(e) =>
                setRimFilter(
                  e.target.value === 'all' ? 'all' : Number(e.target.value)
                )
              }
              className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-3 py-2 text-xs text-white outline-none cursor-pointer"
            >
              <option value="all">Все радиусы (R15–R23)</option>
              {[15, 16, 17, 18, 19, 20, 21, 22, 23].map((r) => (
                <option key={r} value={r}>
                  R{r}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Filtered Grid */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-5 text-xs text-[#8E9BAE]">
            <span>
              Найдено позиций:{' '}
              <span className="text-white font-mono tabular-nums">
                {filteredProducts.length}
              </span>
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="shik-card rounded-2xl p-12 text-center">
              <p className="text-white font-semibold mb-2">
                По заданным фильтрам ничего не найдено
              </p>
              <p className="text-sm text-[#8E9BAE] mb-5">
                Попробуйте расширить диапазон ширины или диаметра колеса.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg bg-[#00B4FF] text-[#0B0F17] text-xs font-semibold cursor-pointer"
              >
                Показать весь каталог
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="shik-card shik-card-hover rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#0B0F17] overflow-hidden border-b border-[#38BDF8]/10">
                      <ShikImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        fallbackTitle={product.name}
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] text-[#8E9BAE] mb-1.5 tabular-nums">
                        {product.format === 'b2b'
                          ? 'Опт B2B'
                          : product.format === 'service'
                            ? 'Услуга СТО'
                            : 'Комплект B2C'}
                        {' · '}
                        {product.tireWidthRange}
                      </p>
                      <h3 className="text-base font-semibold text-white mb-1.5">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                        {product.subtitle}
                      </p>
                      <div className="space-y-1 text-xs border-t border-[#38BDF8]/10 pt-3">
                        {product.specs.slice(0, 3).map((sp) => (
                          <div
                            key={sp.label}
                            className="flex justify-between gap-2"
                          >
                            <span className="text-[#8E9BAE]">{sp.label}</span>
                            <span className="font-mono text-[#CBD5E1] tabular-nums">
                              {sp.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-mono text-lg font-bold text-white tabular-nums">
                        {formatRub(product.price)}
                      </div>
                      <div className="text-[11px] text-[#8E9BAE]">
                        {product.priceUnit}
                      </div>
                    </div>
                    <button
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#0B0F17] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Заказать
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
