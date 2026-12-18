import React, { useState } from 'react';
import { Check, CheckCircle2, Plus } from 'lucide-react';
import { B2B_PRODUCTS, IMAGES, formatRub } from '../data/shikData';
import type { ProductItem } from '../types';
import { ShikImage } from '../components/ShikImage';

interface B2BPageProps {
  onAddToCart: (product: ProductItem) => void;
}

export const B2BPage: React.FC<B2BPageProps> = ({ onAddToCart }) => {
  const [carsPerMonth, setCarsPerMonth] = useState(45);
  const [format, setFormat] = useState<'oem' | 'pro'>('oem');
  const [servicePrice, setServicePrice] = useState(9900);

  // Lead form state
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const unitCost = format === 'oem' ? 1360 : 2400;
  const monthlyCost = carsPerMonth * unitCost;
  const monthlyRevenue = carsPerMonth * servicePrice;
  const monthlyProfit = monthlyRevenue - monthlyCost;
  const annualProfit = monthlyProfit * 12;
  const marginPct = Math.round(((servicePrice - unitCost) / servicePrice) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setFormError('Укажите название компании и корректный телефон (от 10 цифр).');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-20">
      {/* Hero Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#FACC15] mb-2">
            Оптовое направление для РФ · B2B Master Pack
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Поставки рулонных систем ШИК для шинных сетей, магазинов и СТО
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
            Формат для федеральных и региональных сетей (уровня Шинсервис,
            Колесо.ру, 4Точки, Шина.су) и детейлинг-центров. Повышайте средний
            чек с каждого проданного комплекта шин и сезонной переобувки с
            маржинальностью до 86%.
          </p>
          <div className="grid grid-cols-3 gap-4 border-t border-[#FACC15]/20 pt-5">
            <div>
              <div className="font-mono text-xl font-bold text-[#FACC15] tabular-nums">
                1 360 ₽
              </div>
              <div className="text-xs text-[#8E9BAE]">себестоимость OEM</div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-white tabular-nums">
                2 400 ₽
              </div>
              <div className="text-xs text-[#8E9BAE]">себестоимость Pro</div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-[#10B981] tabular-nums">
                до 86%
              </div>
              <div className="text-xs text-[#8E9BAE]">валовая маржа</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#FACC15]/25 bg-[#131B29] min-h-[280px]">
          <ShikImage
            src={IMAGES.b2bRolls}
            alt="Оптовые рулоны ППУ ШИК, канистры и металлические гребёнки-аппликаторы"
            className="w-full h-full object-cover"
            fallbackTitle="B2B Master Pack"
          />
        </div>
      </section>

      {/* Two B2B Supply Formats */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {B2B_PRODUCTS.map((prod) => {
          const isOem = prod.code === 'OEM-ROLL';
          return (
            <div
              key={prod.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between bg-[#131B29] border ${
                isOem ? 'border-[#FACC15]/35' : 'border-[#38BDF8]/25'
              }`}
            >
              <div>
                <p
                  className={`text-xs font-medium mb-2 ${
                    isOem ? 'text-[#FACC15]' : 'text-[#38BDF8]'
                  }`}
                >
                  {isOem
                    ? 'Формат 2 · Заводская схема Continental'
                    : 'Формат 1 · Быстрый запуск без клеевого поста'}
                </p>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {prod.name}
                </h2>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {prod.description}
                </p>

                <ul className="space-y-2.5 mb-6 border-t border-white/10 pt-5">
                  {prod.boxContents.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isOem ? 'text-[#FACC15]' : 'text-[#10B981]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">
                    {formatRub(prod.price)}
                  </div>
                  <div className="text-xs text-[#8E9BAE]">{prod.priceUnit}</div>
                </div>
                <button
                  onClick={() => onAddToCart(prod)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-[#0B0F17] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isOem
                      ? 'bg-[#FACC15] hover:bg-[#FDE047]'
                      : 'bg-[#00B4FF] hover:bg-[#38BDF8]'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  Добавить партию
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Interactive B2B Partner Profit Calculator */}
      <section className="shik-card rounded-2xl p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#10B981] mb-1">
              Финансовая модель партнёра
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Калькулятор дополнительной прибыли СТО
            </h2>
          </div>
          <div className="flex gap-1 p-1 rounded-lg bg-[#0B0F17] border border-[#38BDF8]/15 w-fit">
            <button
              onClick={() => setFormat('oem')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                format === 'oem'
                  ? 'bg-[#FACC15] text-[#0B0F17]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              OEM-Рулон (1 360 ₽/авто)
            </button>
            <button
              onClick={() => setFormat('pro')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                format === 'pro'
                  ? 'bg-[#00B4FF] text-[#0B0F17]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Pro-Рулон (2 400 ₽/авто)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div>
              <div className="flex justify-between text-sm mb-3">
                <label htmlFor="cars-slider" className="text-[#CBD5E1] font-medium">
                  Автомобилей с услугой в месяц
                </label>
                <span className="font-mono text-lg font-bold text-white tabular-nums">
                  {carsPerMonth} авто
                </span>
              </div>
              <input
                id="cars-slider"
                type="range"
                min={10}
                max={150}
                step={5}
                value={carsPerMonth}
                onChange={(e) => setCarsPerMonth(Number(e.target.value))}
                className="w-full shik-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#8E9BAE] mt-2 tabular-nums">
                <span>10 авто</span>
                <span>50 авто</span>
                <span>100 авто</span>
                <span>150 авто</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-3">
                <label htmlFor="price-slider" className="text-[#CBD5E1] font-medium">
                  Цена услуги для клиента (4 колеса)
                </label>
                <span className="font-mono text-lg font-bold text-white tabular-nums">
                  {formatRub(servicePrice)}
                </span>
              </div>
              <input
                id="price-slider"
                type="range"
                min={7500}
                max={15000}
                step={300}
                value={servicePrice}
                onChange={(e) => setServicePrice(Number(e.target.value))}
                className="w-full shik-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#8E9BAE] mt-2 tabular-nums">
                <span>7 500 ₽</span>
                <span>9 900 ₽</span>
                <span>12 000 ₽</span>
                <span>15 000 ₽</span>
              </div>
            </div>

            {/* Visual breakdown bar */}
            <div className="pt-2">
              <div className="flex justify-between text-xs mb-2 text-[#94A3B8]">
                <span>Себестоимость материала ({100 - marginPct}%)</span>
                <span className="text-[#10B981]">Маржа партнёра ({marginPct}%)</span>
              </div>
              <div className="h-3.5 rounded-full bg-[#0B0F17] overflow-hidden flex border border-white/10">
                <div
                  className="h-full bg-[#FF5A36]/80 transition-all duration-300"
                  style={{ width: `${100 - marginPct}%` }}
                />
                <div
                  className="h-full bg-[#10B981] transition-all duration-300"
                  style={{ width: `${marginPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#0B0F17] border border-[#38BDF8]/12 p-5">
              <div className="text-xs text-[#8E9BAE] mb-1">
                Закупка материала в месяц
              </div>
              <div className="font-mono text-2xl font-bold text-white tabular-nums">
                {formatRub(monthlyCost)}
              </div>
              <div className="text-xs text-[#8E9BAE] mt-1 tabular-nums">
                {formatRub(unitCost)} × {carsPerMonth} авто
              </div>
            </div>

            <div className="rounded-xl bg-[#0B0F17] border border-[#38BDF8]/12 p-5">
              <div className="text-xs text-[#8E9BAE] mb-1">
                Выручка от услуги в месяц
              </div>
              <div className="font-mono text-2xl font-bold text-[#38BDF8] tabular-nums">
                {formatRub(monthlyRevenue)}
              </div>
              <div className="text-xs text-[#8E9BAE] mt-1 tabular-nums">
                средний чек {formatRub(servicePrice)}
              </div>
            </div>

            <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/35 p-5 sm:col-span-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs text-[#34D399] font-medium mb-1">
                  Чистая дополнительная прибыль (до учёта ФОТ)
                </div>
                <div className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {formatRub(monthlyProfit)}
                  <span className="text-sm font-normal text-[#94A3B8]"> / мес</span>
                </div>
              </div>
              <div className="sm:text-right font-mono tabular-nums">
                <div className="text-xs text-[#8E9BAE]">За год (12 мес.)</div>
                <div className="text-lg font-bold text-[#34D399]">
                  {formatRub(annualProfit)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Test Box Request Form */}
      <section className="shik-card rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#FACC15] mb-2">
            Тест для вашего технолога
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
            Запросить оптовый прайс-лист и бесплатный тестовый бокс
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
            Отправим образцы обоих материалов (Pro-Рулон и OEM-Рулон без клея),
            прайс по объёмам 25 / 50 / 200+ авто и технологическую карту
            монтажа для мастеров вашего центра.
          </p>
          <ul className="space-y-2 text-xs text-[#CBD5E1]">
            <li>· Договор поставки и работа с НДС / ЭДО (Диадок)</li>
            <li>· Отгрузка со склада в МО за 24 часа</li>
            <li>· Закреплённый бренд-инженер и обучение команды</li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/35 p-8 flex flex-col items-start gap-3">
              <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
              <h3 className="text-xl font-bold text-white">
                Заявка принята — отправим прайс и согласуем тестовый бокс
              </h3>
              <p className="text-sm text-[#CBD5E1]">
                Менеджер оптового отдела свяжется с{' '}
                <span className="font-semibold text-white">{company}</span> по
                номеру <span className="font-mono text-white">{phone}</span> в
                течение 2 рабочих часов.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setCompany('');
                  setContactName('');
                  setPhone('');
                  setCity('');
                }}
                className="mt-2 text-xs text-[#38BDF8] hover:text-white font-medium cursor-pointer"
              >
                Отправить ещё одну заявку
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Название компании / СТО *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Например, ШинЦентр Премиум"
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Контактное лицо
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Имя и должность"
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Телефон для связи *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (999) 000-00-00"
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm font-mono text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#94A3B8] mb-1.5">
                    Город / регион
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Москва, Казань, Екатеринбург..."
                    className="w-full rounded-lg bg-[#0B0F17] border border-[#38BDF8]/20 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#00B4FF]"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs text-[#FF7D5F]">{formError}</p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#FACC15] hover:bg-[#FDE047] text-[#0B0F17] text-sm font-semibold transition-colors cursor-pointer"
              >
                Запросить прайс-лист и тестовый бокс
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
