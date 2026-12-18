import type {
  KitCode,
  ProductItem,
  TireCalcResult,
  TireInput,
} from '../types';

export const IMAGES = {
  heroTire: '/src/assets/images/hero_tire_studio_1797625532150.jpg',
  kitBox: '/src/assets/images/kit_shik_box_1797625531279.jpg',
  kitEv: '/src/assets/images/kit_shik_ev_1797625532033.jpg',
  b2bRolls: '/src/assets/images/b2b_foam_rolls_1797625533031.jpg',
  foamMacro: '/src/assets/images/tech_foam_macro_1797625533821.jpg',
} as const;

export const CONTACT_INFO = {
  phoneDisplay: '+7 (800) 555-35-35',
  phoneHref: 'tel:+78005553535',
  email: 'order@shik-acoustic.ru',
  b2bEmail: 'b2b@shik-acoustic.ru',
  address: '142100, Московская обл., г. Подольск, ул. Индустриальная, д. 18, корп. 3',
  hours: 'Пн–Сб: 09:00–20:00 МСК',
  company: 'ООО «ШИК Акустика»',
  inn: '5036194820',
  ogrn: '1245000084192',
};

export const MESSENGERS = [
  { id: 'tg', name: 'Telegram', handle: '@shik_acoustic', href: 'https://t.me/shik_acoustic', color: '#38BDF8' },
  { id: 'wa', name: 'WhatsApp', handle: '+7 (800) 555-35-35', href: 'https://wa.me/78005553535', color: '#10B981' },
  { id: 'max', name: 'MAX', handle: 'ШИК Поддержка', href: 'https://max.ru', color: '#818CF8' },
  { id: 'vk', name: 'ВКонтакте', handle: 'vk.com/shik_acoustic', href: 'https://vk.com', color: '#00B4FF' },
];

export const MARKETPLACES = [
  {
    id: 'ym',
    name: 'Яндекс Маркет',
    tagline: 'Экспресс-доставка ПВЗ и курьером от 1 дня',
    url: 'https://market.yandex.ru',
    accent: '#FACC15',
  },
  {
    id: 'ozon',
    name: 'Ozon',
    tagline: 'Официальная витрина · возврат 14 дней',
    url: 'https://www.ozon.ru',
    accent: '#38BDF8',
  },
  {
    id: 'wb',
    name: 'Wildberries',
    tagline: 'Наличие на региональных складах по РФ',
    url: 'https://www.wildberries.ru',
    accent: '#C084FC',
  },
  {
    id: 'avito',
    name: 'Авито Бизнес',
    tagline: 'Мелкий опт, розница и самовывоз со склада',
    url: 'https://www.avito.ru',
    accent: '#10B981',
  },
];

export const CORE_KITS: ProductItem[] = [
  {
    id: 'shik-s',
    code: 'S',
    name: 'ШИК-S (Compact)',
    subtitle: 'Для компактных городских седанов и хэтчбеков',
    format: 'b2c',
    price: 4600,
    priceUnit: 'комплект на 4 колеса',
    tireWidthRange: '175–195 мм',
    widthMin: 175,
    widthMax: 195,
    rimMin: 15,
    rimMax: 17,
    tapeWidthMm: 145,
    marginMm: '15–25 мм на сторону',
    weightPerWheel: '120–145 г',
    vehicles: ['sedan'],
    image: IMAGES.kitBox,
    boxContents: [
      '4 полосы ретикулированного ППУ SPG 2540 Волна 20 мм (ширина 145 мм, фаска 45°)',
      'Флакон №1: Очиститель силикона и масел гермослоя — 250 мл',
      'Флакон №2: Праймер-активатор адгезии — 250 мл',
      'Прикаточный металлический ролик 30 мм на подшипнике',
      'Нитриловые перчатки (2 пары) и салфетки безворсовые',
      'Печатная инструкция с QR-кодом на видеомонтаж',
    ],
    description:
      'Точная подрезка 145 мм перекрывает до 81% плоской беговой дорожки шин 175–195 мм, оставляя защитный буфер от плечевого изгиба.',
    specs: [
      { label: 'Ширина ленты', value: '145 мм' },
      { label: 'Толщина / профиль', value: '20 мм, волна' },
      { label: 'Отступ от плеча', value: '15–25 мм' },
      { label: 'Рабочая температура', value: '−45…+110 °C' },
    ],
  },
  {
    id: 'shik-m',
    code: 'M',
    name: 'ШИК-M (Standard)',
    subtitle: 'Самый востребованный размер для седанов C/D класса',
    format: 'b2c',
    price: 5400,
    priceUnit: 'комплект на 4 колеса',
    tireWidthRange: '205–225 мм',
    widthMin: 205,
    widthMax: 225,
    rimMin: 16,
    rimMax: 19,
    tapeWidthMm: 170,
    marginMm: '17–28 мм на сторону',
    weightPerWheel: '150–180 г',
    vehicles: ['sedan', 'suv'],
    image: IMAGES.heroTire,
    badge: 'Хит продаж',
    boxContents: [
      '4 полосы ретикулированного ППУ SPG 2540 Волна 20 мм (ширина 170 мм, фаска 45°)',
      'Флакон №1: Очиститель силикона и масел гермослоя — 250 мл',
      'Флакон №2: Праймер-активатор адгезии — 250 мл',
      'Прикаточный металлический ролик 30 мм на подшипнике',
      'Нитриловые перчатки (2 пары) и салфетки безворсовые',
      'Печатная инструкция с QR-кодом на видеомонтаж',
    ],
    description:
      'Усиленная ширина ленты 170 мм специально для профилей 205–225 мм — на 20 мм шире стандартных универсальных полос конкурентов (150 мм).',
    specs: [
      { label: 'Ширина ленты', value: '170 мм' },
      { label: 'Толщина / профиль', value: '20 мм, волна' },
      { label: 'Отступ от плеча', value: '17–28 мм' },
      { label: 'Рабочая температура', value: '−45…+110 °C' },
    ],
  },
  {
    id: 'shik-l',
    code: 'L',
    name: 'ШИК-L (Cross / Business)',
    subtitle: 'Для кроссоверов, бизнес-седанов и универсалов',
    format: 'b2c',
    price: 6400,
    priceUnit: 'комплект на 4 колеса',
    tireWidthRange: '235–255 мм',
    widthMin: 235,
    widthMax: 255,
    rimMin: 17,
    rimMax: 21,
    tapeWidthMm: 195,
    marginMm: '20–30 мм на сторону',
    weightPerWheel: '185–215 г',
    vehicles: ['sedan', 'suv'],
    image: IMAGES.kitBox,
    boxContents: [
      '4 полосы ретикулированного ППУ SPG 2540 Волна 20 мм (ширина 195 мм, фаска 45°)',
      'Флакон №1: Очиститель силикона и масел гермослоя — 250 мл',
      'Флакон №2: Праймер-активатор адгезии — 250 мл',
      'Прикаточный металлический ролик 30 мм на подшипнике',
      'Нитриловые перчатки (2 пары) и салфетки безворсовые',
      'Печатная инструкция с QR-кодом на видеомонтаж',
    ],
    description:
      'Рассчитан на повышенную нагрузку и ширину беговой дорожки кроссоверов. Скошенная кромка 45° исключает отрыв краёв в поворотах.',
    specs: [
      { label: 'Ширина ленты', value: '195 мм' },
      { label: 'Толщина / профиль', value: '20 мм, волна' },
      { label: 'Отступ от плеча', value: '20–30 мм' },
      { label: 'Рабочая температура', value: '−45…+110 °C' },
    ],
  },
  {
    id: 'shik-xl',
    code: 'XL',
    name: 'ШИК-XL (Sport / SUV)',
    subtitle: 'Для широких низкопрофильных шин и полноразмерных SUV',
    format: 'b2c',
    price: 7600,
    priceUnit: 'комплект на 4 колеса',
    tireWidthRange: '265–315 мм',
    widthMin: 265,
    widthMax: 315,
    rimMin: 19,
    rimMax: 23,
    tapeWidthMm: 225,
    marginMm: '20–30 мм на сторону',
    weightPerWheel: '215–240 г',
    vehicles: ['suv'],
    image: IMAGES.heroTire,
    boxContents: [
      '4 полосы ретикулированного ППУ SPG 2540 Волна 20 мм (ширина 225 мм, фаска 45°)',
      'Флакон №1: Очиститель силикона — 350 мл (усиленный объём)',
      'Флакон №2: Праймер-активатор адгезии — 350 мл',
      'Прикаточный металлический ролик 30 мм на подшипнике',
      'Нитриловые перчатки (2 пары) и салфетки безворсовые',
      'Печатная инструкция с QR-кодом на видеомонтаж',
    ],
    description:
      'Максимальное перекрытие широких спортивных шин 265–315 мм. Акриловая основа на армирующей сетке стабильна на скоростях 200+ км/ч.',
    specs: [
      { label: 'Ширина ленты', value: '225 мм' },
      { label: 'Толщина / профиль', value: '20 мм, волна' },
      { label: 'Отступ от плеча', value: '20–30 мм' },
      { label: 'Рабочая температура', value: '−45…+110 °C' },
    ],
  },
  {
    id: 'shik-ev',
    code: 'EV',
    name: 'ШИК-EV (Электро и гибриды)',
    subtitle: 'Усиленная серия для Zeekr, LiXiang, Voyah, Tesla',
    format: 'b2c',
    price: 8900,
    priceUnit: 'комплект на 4 колеса',
    tireWidthRange: '235–305 мм',
    widthMin: 235,
    widthMax: 305,
    rimMin: 19,
    rimMax: 22,
    tapeWidthMm: 205,
    marginMm: '18–26 мм на сторону',
    weightPerWheel: '210–255 г',
    vehicles: ['ev', 'suv'],
    image: IMAGES.kitEv,
    badge: 'Спецсерия EV',
    boxContents: [
      '4 полосы двухплотностного ППУ SPG 2540 Pro Волна 24 мм (индивидуальный рез 195/205/225 мм)',
      'Усиленный адгезив для тяжёлых электромобилей (масса 2.4–2.9 т)',
      'Флакон №1: Очиститель силикона — 350 мл',
      'Флакон №2: Праймер-активатор адгезии — 350 мл',
      'Прикаточный ролик 30 мм, перчатки, инструкция QR',
    ],
    description:
      'В электромобилях нет шума ДВС, поэтому полостной гул шин 200–250 Гц слышен острее всего. Профиль 24 мм снижает резонанс до −11 дБ.',
    specs: [
      { label: 'Высота волны', value: '24 мм (усиленная)' },
      { label: 'Снижение гула', value: 'до −11 дБ' },
      { label: 'Арматура клея', value: 'Усиленная сетка EV' },
      { label: 'Индекс скорости', value: 'до 270 км/ч' },
    ],
  },
];

export const B2B_PRODUCTS: ProductItem[] = [
  {
    id: 'b2b-pro-roll',
    code: 'PRO-ROLL',
    name: 'ШИК Pro-Рулон (Самоклеящийся)',
    subtitle: 'Бобины 145 / 170 / 195 / 225 мм по 25–50 м + химия 5 л',
    format: 'b2b',
    price: 60000,
    priceUnit: 'партия на 25 авто',
    tireWidthRange: '175–315 мм',
    widthMin: 175,
    widthMax: 315,
    rimMin: 15,
    rimMax: 23,
    tapeWidthMm: 170,
    marginMm: '15–30 мм (подрезка)',
    weightPerWheel: '120–240 г',
    vehicles: ['sedan', 'suv', 'ev'],
    image: IMAGES.b2bRolls,
    badge: 'B2B Master Pack',
    boxContents: [
      '4 калиброванные бобины самоклеящегося ППУ с фаской 45° (по 25–50 м)',
      'Канистра очистителя силикона — 5 л',
      'Канистра праймера-активатора адгезии — 5 л',
      '2 профессиональных металлических прикаточных ролика',
      'POS-материалы и обучение мастеров шиномонтажа',
    ],
    description:
      'Оптимально для детейлинг-центров и шинных студий с потоком до 40 авто в месяц. Себестоимость материала на 4 колеса — 2 400 ₽.',
    specs: [
      { label: 'Себестоимость / авто', value: '2 400 ₽' },
      { label: 'Монтаж', value: 'от +15 °C, без фена' },
      { label: 'Ресурс партии', value: '25 автомобилей' },
      { label: 'Формат отгрузки', value: 'ПЭК / Деловые Линии' },
    ],
  },
  {
    id: 'b2b-oem-roll',
    code: 'OEM-ROLL',
    name: 'ШИК OEM-Рулон (Система Continental)',
    subtitle: 'Чистый ППУ 50–100 м + ПУ-клей 5–20 л + гребёнка 3–5 полос',
    format: 'b2b',
    price: 68000,
    priceUnit: 'партия на 50 авто',
    tireWidthRange: '175–315 мм',
    widthMin: 175,
    widthMax: 315,
    rimMin: 15,
    rimMax: 23,
    tapeWidthMm: 195,
    marginMm: '15–30 мм (индивидуально)',
    weightPerWheel: '110–225 г',
    vehicles: ['sedan', 'suv', 'ev'],
    image: IMAGES.b2bRolls,
    badge: 'Минимальная себестоимость',
    boxContents: [
      'Рулоны чистого ретикулированного ППУ SPG 2540 без клея (50–100 м)',
      'Термостойкий полиуретановый клей — 5–20 л',
      'Профессиональная гребёнка-аппликатор на 3–5 параллельных дорожек',
      'Технологическая карта нанесения по методу Continental ContiSilent™',
    ],
    description:
      'Максимальная маржинальность для сетевых шинных центров (формата Колесо.ру, Шинсервис, 4Точки). Себестоимость на авто — 1 360 ₽.',
    specs: [
      { label: 'Себестоимость / авто', value: '1 360 ₽' },
      { label: 'Метод фиксации', value: '3–5 полос ПУ-клея' },
      { label: 'Ресурс партии', value: '50 автомобилей' },
      { label: 'Заводская схема', value: 'По типу ContiSilent™' },
    ],
  },
];

export const SERVICE_PRODUCTS: ProductItem[] = [
  {
    id: 'shik-mount-service',
    code: 'MOUNT',
    name: 'Установка «под ключ» в партнёрском центре',
    subtitle: 'Монтаж ШИК + очистка гермослоя + 3D-балансировка (4 колеса)',
    format: 'service',
    price: 4500,
    priceUnit: 'работа за 4 колеса',
    tireWidthRange: '175–315 мм',
    widthMin: 175,
    widthMax: 315,
    rimMin: 15,
    rimMax: 23,
    tapeWidthMm: 170,
    marginMm: '15–30 мм',
    weightPerWheel: 'без смещения баланса',
    vehicles: ['sedan', 'suv', 'ev'],
    image: IMAGES.foamMacro,
    boxContents: [
      'Демонтаж / монтаж шин с соблюдением направления вращения',
      'Двухэтапная очистка и активация внутреннего гермослоя',
      'Точная прикатка ППУ роликом с проверкой отступа от плечевой зоны',
      'Контрольная 3D-балансировка комплекта на стенде',
    ],
    description:
      'Стоимость работ в сертифицированном шинном центре вашего города. Комплект ШИК оплачивается отдельно или выбирается на месте.',
    specs: [
      { label: 'Время работы', value: '60–90 минут' },
      { label: 'Гарантия монтажа', value: '2 года' },
      { label: 'География', value: '38 центров РФ' },
      { label: 'Балансировка', value: 'Включена' },
    ],
  },
];

export const ALL_CATALOG_PRODUCTS: ProductItem[] = [
  ...CORE_KITS,
  ...B2B_PRODUCTS,
  ...SERVICE_PRODUCTS,
];

export const TIRE_WIDTH_OPTIONS = [
  175, 185, 195, 205, 215, 225, 235, 245, 255, 265, 275, 285, 295, 305, 315,
];

export const TIRE_PROFILE_OPTIONS = [30, 35, 40, 45, 50, 55, 60, 65, 70];

export const TIRE_RIM_OPTIONS = [15, 16, 17, 18, 19, 20, 21, 22, 23];

export function calculateTireSpec(
  input: TireInput,
  isEv = false
): TireCalcResult {
  const rimMm = input.rim * 25.4;
  const sidewallMm = input.width * (input.profile / 100);
  const outerDiameterMm = Math.round(rimMm + 2 * sidewallMm);
  const circumferenceMm = Math.round(Math.PI * outerDiameterMm);

  // Typical flat inner tread liner width is ~0.88 of nominal section width minus bead/shoulder curvature
  const flatTreadWidthMm = Math.round(
    input.width * (input.profile <= 45 ? 0.89 : 0.85)
  );

  let kitCode: KitCode = 'M';
  let kitName = 'ШИК-M (Standard)';
  let tapeWidthMm = 170;
  let fullSetPrice = 5400;
  let densityFactor = 0.047; // g per mm^2 of surface converted cleanly

  if (input.width <= 195) {
    kitCode = 'S';
    kitName = 'ШИК-S (Compact)';
    tapeWidthMm = 145;
    fullSetPrice = 4600;
    densityFactor = 0.046;
  } else if (input.width <= 225) {
    kitCode = 'M';
    kitName = 'ШИК-M (Standard)';
    tapeWidthMm = 170;
    fullSetPrice = 5400;
    densityFactor = 0.048;
  } else if (input.width <= 255) {
    kitCode = 'L';
    kitName = 'ШИК-L (Cross / Business)';
    tapeWidthMm = 195;
    fullSetPrice = 6400;
    densityFactor = 0.05;
  } else {
    kitCode = 'XL';
    kitName = 'ШИК-XL (Sport / SUV)';
    tapeWidthMm = 225;
    fullSetPrice = 7600;
    densityFactor = 0.052;
  }

  if (isEv) {
    kitCode = 'EV';
    kitName = 'ШИК-EV (Электро / гибрид)';
    fullSetPrice = 8900;
    densityFactor = 0.06; // 24mm wave profile
  }

  // Internal tape length sits inside inner liner radius (~outerDiameter - 2*(tread+belt ~24mm))
  const innerLinerDiameter = Math.max(outerDiameterMm - 48, rimMm + 30);
  const innerLinerCircMm = Math.round(Math.PI * innerLinerDiameter);
  const tapeLengthPerTireM = Number((innerLinerCircMm / 1000).toFixed(2));

  // Total nominal width difference divided between left and right shoulders
  const shoulderMarginEachMm = Math.max(
    12,
    Math.round((input.width - tapeWidthMm) / 2)
  );
  const coveragePercent = Math.min(
    86,
    Math.round((tapeWidthMm / flatTreadWidthMm) * 100)
  );

  // Weight per wheel in grams (120-255g realistic range)
  const rawWeight =
    (tapeWidthMm / 100) * (innerLinerCircMm / 1000) * (densityFactor * 1000);
  const weightPerWheelG = Math.max(115, Math.min(265, Math.round(rawWeight * 0.56)));

  return {
    input,
    outerDiameterMm,
    circumferenceMm,
    kitCode,
    kitName,
    tapeWidthMm,
    flatTreadWidthMm,
    coveragePercent,
    shoulderMarginEachMm,
    marginWarning: shoulderMarginEachMm < 15,
    weightPerWheelG,
    tapeLengthPerTireM,
    unitPriceHalfSet: fullSetPrice / 2,
  };
}

export const NOISE_SCENARIOS = [
  {
    id: 'highway',
    label: 'Трасса 110 км/ч',
    beforeDb: 74,
    afterDb: 65,
    deltaDb: -9,
    note: 'Наиболее выраженный эффект гашения полостного гула 200–250 Гц на шершавом асфальте.',
  },
  {
    id: 'rough',
    label: 'Крупный асфальт',
    beforeDb: 78,
    afterDb: 68,
    deltaDb: -10,
    note: 'При движении по стыкам и крупнозернистому покрытию снижение воспринимаемого гула достигает 50%.',
  },
  {
    id: 'ev',
    label: 'Электромобиль (ШИК-EV)',
    beforeDb: 71,
    afterDb: 60,
    deltaDb: -11,
    note: 'За счёт отсутствия шума ДВС усиленная волна 24 мм убирает доминантный тон колёсных арок.',
  },
  {
    id: 'city',
    label: 'Город 60–80 км/ч',
    beforeDb: 67,
    afterDb: 60,
    deltaDb: -7,
    note: 'Приглушает глухие удары на трамвайных путях, люках и мелких неровностях.',
  },
];

export interface FreqPoint {
  freq: string;
  hz: number;
  stock: number;
  universal150: number;
  shik: number;
  note: string;
}

export const FREQUENCY_DATA: FreqPoint[] = [
  { freq: '63 Гц', hz: 63, stock: 61, universal150: 60, shik: 59, note: 'Низкий шум подвески и неровностей дороги' },
  { freq: '125 Гц', hz: 125, stock: 66, universal150: 63.5, shik: 62, note: 'Предрезонансная область жёсткого каркаса шины' },
  { freq: '160 Гц', hz: 160, stock: 69, universal150: 65, shik: 62.5, note: 'Начало стоячей акустической волны в полости' },
  { freq: '200 Гц', hz: 200, stock: 73, universal150: 67.5, shik: 64, note: 'Нижний край полостного резонанса шины' },
  { freq: '220 Гц', hz: 220, stock: 76, universal150: 69.5, shik: 65.2, note: 'Пик резонансного гула шины — снижение на 10,8 дБ' },
  { freq: '250 Гц', hz: 250, stock: 74, universal150: 68, shik: 64.5, note: 'Верхний край резонансной полки протектора' },
  { freq: '315 Гц', hz: 315, stock: 68, universal150: 64.5, shik: 62, note: 'Вторичная гармоника воздушного объёма' },
  { freq: '500 Гц', hz: 500, stock: 63, universal150: 61, shik: 59.5, note: 'Среднечастотный фон от ламелей протектора' },
  { freq: '1 кГц', hz: 1000, stock: 58, universal150: 57, shik: 55.8, note: 'Шум сцепления и мокрого асфальта' },
  { freq: '2 кГц', hz: 2000, stock: 52, universal150: 51.5, shik: 50.8, note: 'Аэродинамический фон и свист шашек' },
];

export const BRAND_COMPARISON = [
  {
    brand: 'ШИК (Комплект / B2B)',
    material: 'Ретикулированный ППУ SPG 2540 Волна 20/24 мм',
    widthApproach: '4 размера: 145 / 170 / 195 / 225 мм + EV',
    edgeGeometry: 'Отступ 15–30 мм + фаска 45°',
    reduction: '−9…11 дБ (пик 220 Гц)',
    tempRange: '−45…+110 °C',
    mount: 'Самоклейка (без фена) / 3–5 полос ПУ-клея',
    priceNote: '4 600 – 8 900 ₽ / комплект',
    isShik: true,
  },
  {
    brand: 'Michelin Acoustic',
    material: 'Полиуретановая губка внутри гермослоя',
    widthApproach: 'Заводская интеграция под модель',
    edgeGeometry: 'Прямая кромка, узкая лента',
    reduction: 'до −6…8 дБ (по заяв. производителя)',
    tempRange: 'до +100 °C',
    mount: 'Только при покупке новых шин Michelin',
    priceNote: 'Переплата +20–35% к шине',
    isShik: false,
  },
  {
    brand: 'Continental ContiSilent™',
    material: 'Полиуретановая пена на полосовом клее',
    widthApproach: 'Средняя ширина под профиль',
    edgeGeometry: 'Вязкий клеевой слой / полосы',
    reduction: 'до −9 дБ в салоне',
    tempRange: '−30…+100 °C',
    mount: 'Только заводское исполнение',
    priceNote: 'Переплата +25–40% к шине',
    isShik: false,
  },
  {
    brand: 'Hankook Sound Absorber',
    material: 'Ячеистый ППУ низкой плотности',
    widthApproach: 'Заводская лента по центру',
    edgeGeometry: 'Прямой срез',
    reduction: '−5…7 дБ на 200 Гц',
    tempRange: '−30…+95 °C',
    mount: 'Только при покупке шин Hankook',
    priceNote: 'Ограниченный выбор типоразмеров',
    isShik: false,
  },
  {
    brand: 'Kumho K-Silent',
    material: 'Перфорированная полиуретановая пена',
    widthApproach: 'Стандартная центральная полоса',
    edgeGeometry: 'Скруглённая ступенька',
    reduction: '−4,5…6 дБ',
    tempRange: '−30…+95 °C',
    mount: 'Только заводские шины Kumho',
    priceNote: 'Редкое наличие в РФ',
    isShik: false,
  },
];

export const SHIK_VS_UNIVERSAL = [
  {
    criterion: 'Ширина ленты',
    universal: 'Одна полоса 150 мм на все шины',
    shik: '4 точных размера: 145 / 170 / 195 / 225 мм',
  },
  {
    criterion: 'Перекрытие беговой дорожки (225/50 R17)',
    universal: '≈66% (недобор по краям)',
    shik: '≈80–83% плоской дорожки',
  },
  {
    criterion: 'Отступ от зоны изгиба плеча',
    universal: 'Не рассчитывается (риск отрыва на 265+ или недобор на 205)',
    shik: 'Обязательный буфер 15–30 мм с каждой стороны',
  },
  {
    criterion: 'Геометрия кромки',
    universal: 'Прямой угол 90° (концентратор напряжения)',
    shik: 'Скошенная фаска 45° — плавный переход деформации',
  },
  {
    criterion: 'Подготовка и адгезия',
    universal: 'Салфетка и неизвестный бытовой клей',
    shik: 'Двухэтапно: Антисиликон + Праймер-активатор (от +15 °C)',
  },
  {
    criterion: 'Оптовый формат для СТО (B2B)',
    universal: 'Только розничные коробки с наценкой',
    shik: 'Pro-Рулон (самоклейка) и OEM-Рулон (метод Continental)',
  },
];

export const DELIVERY_CITIES = [
  { city: 'Москва и МО', cdekDays: '1–2 дня', cdekPrice: 390, boxberryDays: '2 дня', boxberryPrice: 350 },
  { city: 'Санкт-Петербург', cdekDays: '2 дня', cdekPrice: 440, boxberryDays: '2–3 дня', boxberryPrice: 390 },
  { city: 'Казань', cdekDays: '2–3 дня', cdekPrice: 490, boxberryDays: '3 дня', boxberryPrice: 440 },
  { city: 'Екатеринбург', cdekDays: '3–4 дня', cdekPrice: 560, boxberryDays: '4 дня', boxberryPrice: 490 },
  { city: 'Новосибирск', cdekDays: '4–5 дней', cdekPrice: 640, boxberryDays: '5 дней', boxberryPrice: 590 },
  { city: 'Краснодар / Ростов-на-Дону', cdekDays: '3 дня', cdekPrice: 510, boxberryDays: '3–4 дня', boxberryPrice: 460 },
  { city: 'Владивосток', cdekDays: '6–8 дней', cdekPrice: 890, boxberryDays: '7–9 дней', boxberryPrice: 790 },
];

export const PARTNER_CENTERS = [
  {
    id: 'msk-1',
    city: 'Москва',
    name: 'ШинСервис Премиум — Варшавка',
    address: 'Варшавское ш., д. 170Г',
    services: 'Монтаж ШИК · EV · 3D-балансировка',
    hours: '09:00–22:00',
    x: 24,
    y: 44,
  },
  {
    id: 'spb-1',
    city: 'Санкт-Петербург',
    name: 'АкустикШина — Приморский',
    address: 'ул. Савушкина, д. 83, корп. 3',
    services: 'Монтаж ШИК · Сезонное хранение',
    hours: '09:00–21:00',
    x: 18,
    y: 26,
  },
  {
    id: 'kzn-1',
    city: 'Казань',
    name: 'КолесоПроф — Южный тракт',
    address: 'просп. Победы, д. 204',
    services: 'Монтаж ШИК · OEM-клеи Continental',
    hours: '08:30–21:00',
    x: 41,
    y: 50,
  },
  {
    id: 'krd-1',
    city: 'Краснодар',
    name: 'ЮгШина Детейлинг',
    address: 'ул. Уральская, д. 142',
    services: 'Монтаж ШИК · Серия EV · Шиномонтаж',
    hours: '09:00–20:00',
    x: 21,
    y: 74,
  },
  {
    id: 'ekb-1',
    city: 'Екатеринбург',
    name: 'УралШинЦентр',
    address: 'ул. Репина, д. 94',
    services: 'Монтаж ШИК · Оптовая выдача B2B',
    hours: '09:00–21:00',
    x: 56,
    y: 48,
  },
  {
    id: 'nsk-1',
    city: 'Новосибирск',
    name: 'СибАкустик Шины',
    address: 'ул. Большевистская, д. 131',
    services: 'Монтаж ШИК · 3D-балансировка',
    hours: '09:00–20:00',
    x: 74,
    y: 56,
  },
];

export function formatRub(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(value)) + ' ₽';
}
