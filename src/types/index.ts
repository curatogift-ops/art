export type AspectRatio =
  | "3:4"
  | "4:5"
  | "1:1"
  | "16:9"
  | "2:3"
  | "5:4"
  | "3:2";

export interface ImageSlot {
  id: string;
  label: string;
  aspectRatio: AspectRatio;
  alt: string;
}

export interface PaintingVariant {
  id: string;
  label: string;
  sizeLabel: string;
  priceLabel: string;
  available: boolean;
}

export interface Painting {
  id: string;
  slug: string;
  title: string;
  artist: string;
  priceLabel: string;
  category: string;
  categorySlug: string;
  collectionIds: string[];
  description: string;
  medium: string;
  year: string;
  dimensions: string;
  availability: "available" | "sold" | "reserved";
  isBestseller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  plateNumber: string;
  images: ImageSlot[];
  variants: PaintingVariant[];
  relatedIds: string[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: ImageSlot;
  paintingCountLabel: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  plateNumber: string;
  image: ImageSlot;
  paintingIds: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
}

export interface CartItem {
  paintingId: string;
  variantId: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface OrderItem {
  paintingId: string;
  variantId: string;
  title: string;
  variantLabel: string;
  priceLabel: string;
  quantity: number;
}

export type OrderStatus =
  | "processing"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotalLabel: string;
  taxLabel: string;
  shippingLabel: string;
  discountLabel: string;
  totalLabel: string;
  shippingAddress: Address;
  trackingNumber: string;
  trackingSteps: { label: string; date: string; complete: boolean }[];
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ShopFilters {
  category?: string;
  availability?: string;
  collection?: string;
  query?: string;
  sort?: "featured" | "newest" | "price-asc" | "price-desc" | "title";
}

export interface CheckoutPayload {
  email: string;
  shippingAddress: Omit<Address, "id" | "label" | "isDefault">;
  paymentMethod: "card" | "bank" | "cod";
  discountCode?: string;
}
