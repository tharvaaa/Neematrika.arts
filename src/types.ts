export type ProductCategory =
  | 'Lighters'
  | 'Ashtrays'
  | 'Mobile Purses'
  | 'AirPods Covers';

export type FilterCategory = 'All Pieces' | ProductCategory;

export type ActivePage = 'shop' | 'contact';

export interface MaterialSwatch {
  id: string;
  name: string;
  hex: string;
  description: string;
}

export interface HardwareOption {
  id: string;
  name: string;
  hex: string;
}

export interface MotifOption {
  id: string;
  name: string;
  extraCost: number;
}

export interface BookingBatch {
  id: string;
  label: string;
  shipDate: string;
  extraCost: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  basePrice: number;
  turnaround: string;
  editionNote: string;
  description: string;
  craftDetails: string;
  image: string;
  imageAlt: string;
  fitOptions: string[];
  swatches: MaterialSwatch[];
  hardwareOptions: HardwareOption[];
  supportsMonogram: boolean;
  monogramLabel: string;
}

export interface CustomizationSelection {
  swatch: MaterialSwatch;
  hardware: HardwareOption;
  fitOption: string;
  monogram: string;
  motif: MotifOption;
  batch: BookingBatch;
  notes: string;
  referenceImageDataUrl?: string;
  referenceImageName?: string;
  referenceApplication?: string;
}

export interface CustomizedCartItem {
  cartItemId: string;
  product: Product;
  customization: CustomizationSelection;
  unitPrice: number;
  quantity: number;
}

export type PaymentMethod = 'card' | 'deposit' | 'cod';

export interface ConfirmedBooking {
  referenceId: string;
  customerName: string;
  email: string;
  addressSummary: string;
  paymentMethod: PaymentMethod;
  totalAmount: number;
  amountDueNow: number;
  items: CustomizedCartItem[];
  createdAt: string;
}
