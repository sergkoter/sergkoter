import React, { useState } from 'react';
import {
  BRAND_COMPARISON,
  IMAGES,
  SHIK_VS_UNIVERSAL,
} from '../data/shikData';
import type { AdhesiveMethod } from '../types';
import { AcousticChartSvg } from '../components/AcousticChartSvg';
import { ShikImage } from '../components/ShikImage';
import { TireCrossSectionSvg } from '../components/TireCrossSectionSvg';

const MOUNT_STEPS_SELF = [
  {
    num: '01',
    title: 'Очистка силикона (Флакон №1)',
    text: 'После разбортовки колеса равномерно нанесите Антисиликон на внутреннюю беговую дорожку и протрите безворсовыми салфетками до полного удаления разделительной смазки пресс-формы.',
    safety: 'Температура в помещении и шины — не ниже +15 °C.',
  },
  {
    num: '02',
    title: 'Праймер-активатор (Флакон №2)',
    text: 'Тонким слоем нанесите активатор адгезии по центральной зоне шириной под размер ленты (145/170/195/225 мм) и выдержите 3–5 минут до матового подсыхания.',
    safety: 'Не требует строительного фена или открытого нагрева.',
  },
  {
    num: '03',
    title: 'Центровка и прикатка роликом',
    text: 'Снимая защитный лайнер частями, уложите ППУ строго по центру с одинаковым буферным отступом 15–30 мм от плечевой зоны. Тщательно прокатайте металлическим роликом 30 мм от середины к краям.',
    safety: 'Контролируйте отсутствие натяга и складок в стыке.',
  },
  {
    num: '04',
    title: 'Сборка и контрольная балансировка',
    text: 'Оставьте шину в покое на 15–20 минут для первичной схватки акрилового слоя, затем выполните монтаж на диск и стандартную 3D-балансировку.',
    safety: 'Полный набор прочности клея — 24 часа (до 200+ км/ч).',
  },
];

const MOUNT_STEPS_OEM = [
  {
    num: '01',
    title: 'Обезжиривание гермослоя',
    text: 'Промышленная подготовка внутренней поверхности антисиликоном (канистры по 5 л) на поворотном стенде шинного центра.',
    safety: 'Обеспечивает прочность клеевого шва на всём сроке службы шины.',
  },
  {
    num: '02',
    title: 'Нанесение 3–5 полос ПУ-клея',
    text: 'Через металлическую гребёнку-аппликатор наносятся 3–5 параллельных дорожек термостойкого полиуретанового клея по заводской схеме Continental ContiSilent™.',
    safety: 'Работа в проветриваемом боксе и нитриловых перчатках.',
  },
  {
    num: '03',
    title: 'Укладка чистого ППУ SPG 2540',
    text: 'Отрезанная по длине окружности полоса из мастер-рулона (50–100 м) прикатывается к дорожкам клея с обязательным отступом 15–30 мм от плеча.',
    safety: 'Минимальная себестоимость материала — 1 360 ₽ на авто.',
  },
  {
    num: '04',
    title: 'Контроль отступа и балансировка',
    text: 'Визуальная проверка фаски 45° и равномерности клеевых дорожек, после чего шина монтируется на диск и балансируется.',
    safety: 'Полосовая схема компенсирует прогиб пятна контакта.',
  },
];

export const TechnologyPage: React.FC = () => {
  const [method, setMethod] = useState<AdhesiveMethod>('self-adhesive');
  const steps = method === 'self-adhesive' ? MOUNT_STEPS_SELF : MOUNT_STEPS_OEM;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-20">
      {/* Intro & Material Dossier */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#38BDF8] mb-2">
            Инженерия и физика звука
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Почему ППУ SPG 2540 гасит гул и не отклеивается на скорости 200+ км/ч
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-8">
            Основной источник монотонного «гула» на гладком асфальте — стоячая
            акустическая волна (полостной резонанс) внутри воздушного объёма
            шины в диапазоне 200–250 Гц. Открытые ячейки ретикулированного
            полиэфирного ППУ превращают звуковую энергию в рассеянное тепло,
            снижая уровень шума в салоне на 9–11 дБ без утяжеления подвески.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#38BDF8]/15 pt-6">
            {[
              { v: 'SPG 2540', l: 'Марка ППУ' },
              { v: '25 кг/м³', l: 'Плотность' },
              { v: '20 / 24 мм', l: 'Высота волны' },
              { v: '−45…+110 °C', l: 'Диапазон работы' },
            ].map((spec) => (
              <div key={spec.l}>
                <div className="font-mono text-base font-bold text-white tabular-nums">
                  {spec.v}
                </div>
                <div className="text-xs text-[#8E9BAE] mt-0.5">{spec.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#38BDF8]/18 bg-[#131B29] min-h-[280px]">
          <ShikImage
            src={IMAGES.foamMacro}
            alt="Макросъёмка открытоячеистого ретикулированного ППУ SPG 2540 с фаской 45°"
            className="w-full h-full object-cover"
            fallbackTitle="ППУ SPG 2540 Волна"
          />
        </div>
      </section>

      {/* Interactive Frequency Chart */}
      <section className="shik-card rounded-2xl p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-medium text-[#38BDF8] mb-1">
            Спектральный анализ
          </p>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Снижение шума по частотам (63 Гц – 2 кГц)
          </h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Наведите курсор или нажмите на нужную частоту на графике для
            точного сравнения дБ.
          </p>
        </div>
        <AcousticChartSvg />
      </section>

      {/* Edge Geometry & Adhesive comparison */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-medium text-[#38BDF8]">
            Защита от эксплуатационных деформаций
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Отступ 15–30 мм от плеча + скошенная фаска 45°
          </h2>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Универсальные прямоугольные полосы 150 мм без учёта профиля дают два
            сценария отказа: на широких шинах 265–315 мм они перекрывают менее
            60% пятна контакта и слабо гасят резонанс, а на узких профилях
            край заходит в зону циклического изгиба корда и начинает отрываться.
          </p>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Мы рассчитываем ширину так, чтобы лента перекрывала до 80% плоской
            беговой дорожки, но не доходила 15–30 мм до плечевой зоны. Скос
            45° снимает концентрацию сдвиговых напряжений при прохождении
            поворотов и на скоростях свыше 200 км/ч.
          </p>
        </div>
        <div className="lg:col-span-6 shik-card rounded-2xl p-6">
          <TireCrossSectionSvg
            tireWidthMm={245}
            tapeWidthMm={195}
            marginEachMm={25}
            method={method}
          />
        </div>
      </section>

      {/* Comparison Table: SHIK vs Universal 150mm */}
      <section>
        <h2 className="text-2xl font-bold text-white tracking-tight mb-6">
          ШИК против универсальных наборов 150 мм
        </h2>
        <div className="shik-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[#38BDF8]/18 bg-[#0E1420] text-xs text-[#94A3B8]">
                  <th className="px-5 py-4 font-semibold w-[28%]">Параметр</th>
                  <th className="px-5 py-4 font-semibold w-[36%]">
                    Универсальный набор 150 мм
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#38BDF8] w-[36%]">
                    Система ШИК
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#38BDF8]/10 text-sm">
                {SHIK_VS_UNIVERSAL.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-5 py-4 font-medium text-white">
                      {row.criterion}
                    </td>
                    <td className="px-5 py-4 text-[#94A3B8]">{row.universal}</td>
                    <td className="px-5 py-4 text-[#E0F2FE] font-medium">
                      {row.shik}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Comparison Table: OEM Global Brands */}
      <section>
        <h2 className="text-2xl font-bold text-white tracking-tight mb-6">
          Сравнение с заводскими технологиями мировых брендов
        </h2>
        <div className="shik-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-[#38BDF8]/18 bg-[#0E1420] text-xs text-[#94A3B8]">
                  <th className="px-4 py-4 font-semibold">Технология</th>
                  <th className="px-4 py-4 font-semibold">Материал</th>
                  <th className="px-4 py-4 font-semibold">Кромка / буфер</th>
                  <th className="px-4 py-4 font-semibold">Эффект</th>
                  <th className="px-4 py-4 font-semibold">Диапазон</th>
                  <th className="px-4 py-4 font-semibold">Доступность / цена</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#38BDF8]/10 text-xs">
                {BRAND_COMPARISON.map((row) => (
                  <tr
                    key={row.brand}
                    className={row.isShik ? 'bg-[#00B4FF]/8' : ''}
                  >
                    <td
                      className={`px-4 py-4 font-semibold whitespace-nowrap ${
                        row.isShik ? 'text-[#38BDF8]' : 'text-white'
                      }`}
                    >
                      {row.brand}
                    </td>
                    <td className="px-4 py-4 text-[#CBD5E1]">{row.material}</td>
                    <td className="px-4 py-4 text-[#94A3B8]">
                      {row.edgeGeometry}
                    </td>
                    <td className="px-4 py-4 font-mono tabular-nums text-white whitespace-nowrap">
                      {row.reduction}
                    </td>
                    <td className="px-4 py-4 font-mono tabular-nums text-[#CBD5E1] whitespace-nowrap">
                      {row.tempRange}
                    </td>
                    <td className="px-4 py-4 text-[#CBD5E1]">{row.priceNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4-Step Installation Guide */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#38BDF8] mb-1">
              Регламент монтажа
            </p>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Пошаговая инструкция (4 этапа)
            </h2>
          </div>
          <div className="flex gap-1 p-1 rounded-lg bg-[#131B29] border border-[#38BDF8]/15 w-fit">
            <button
              onClick={() => setMethod('self-adhesive')}
              className={`px-4 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                method === 'self-adhesive'
                  ? 'bg-[#00B4FF] text-[#0B0F17]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Самоклейка (B2C)
            </button>
            <button
              onClick={() => setMethod('continental-stripe')}
              className={`px-4 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                method === 'continental-stripe'
                  ? 'bg-[#FACC15] text-[#0B0F17]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Полосы ПУ-клея (B2B)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.num}
              className="shik-card rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-2xl font-bold text-[#38BDF8]/80 tabular-nums">
                  {s.num}.
                </span>
                <h3 className="text-base font-semibold text-white mt-3 mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {s.text}
                </p>
              </div>
              <p className="text-[11px] text-[#CBD5E1] border-t border-[#38BDF8]/12 pt-3 mt-5">
                {s.safety}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
