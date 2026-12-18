export type PageId =
  | 'home'
  | 'catalog'
  | 'calculator'
  | 'technology'
  | 'b2b'
  | 'contacts';

export type KitCode = 'S' | 'M' | 'L' | 'XL' | 'EV';

export type VehicleCategory = 'sedan' | 'suv' | 'ev';

export type ProductFormat = 'b2c' | 'b2b' | 'service';

export type AdhesiveMethod = 'self-adhesive' | 'continental-stripe';

export interface ProductItem {
  id: string;
  code: KitCode | 'PRO-ROLL' | 'OEM-ROLL' | 'CHEM-KIT' | 'MOUNT';
  name: string;
  subtitle: string;
  format: ProductFormat;
  price: number;
  priceUnit: string;
  tireWidthRange: string;
  widthMin: number;
  widthMax: number;
  rimMin: number;
  rimMax: number;
  tapeWidthMm: number;
  marginMm: string;
  weightPerWheel: string;
  vehicles: VehicleCategory[];
  image: string;
  badge?: string;
  boxContents: string[];
  description: string;
  specs: { label: string; value: string }[];
}

export interface TireInput {
  width: number;
  profile: number;
  rim: number;
}

export interface TireCalcResult {
  input: TireInput;
  outerDiameterMm: number;
  circumferenceMm: number;
  kitCode: KitCode;
  kitName: string;
  tapeWidthMm: number;
  flatTreadWidthMm: number;
  coveragePercent: number;
  shoulderMarginEachMm: number;
  marginWarning: boolean;
  weightPerWheelG: number;
  tapeLengthPerTireM: number;
  unitPriceHalfSet: number;
}

export interface CartItem {
  productId: string;
  name: string;
  meta: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  delivery: string;
  total: number;
  itemsSummary: string;
  note?: string;
}

export interface CallbackContext {
  title: string;
  subtitle: string;
  presetNote?: string;
  mode: 'callback' | 'order' | 'b2b';
  orderAmount?: number;
}
