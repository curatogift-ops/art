import {
  categories,
  collections,
  faqs,
  mockAddresses,
  mockOrders,
  mockUser,
  paintings,
  testimonials,
  galleryStrip,
  SITE,
} from "@/lib/data/mock";
import type {
  CheckoutPayload,
  Order,
  Painting,
  ShopFilters,
} from "@/types";

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  site: () => SITE,

  getPaintings: async (filters: ShopFilters = {}): Promise<Painting[]> => {
    await delay();
    let result = [...paintings];

    if (filters.category) {
      result = result.filter((p) => p.categorySlug === filters.category);
    }
    if (filters.availability) {
      result = result.filter((p) => p.availability === filters.availability);
    }
    if (filters.collection) {
      result = result.filter((p) =>
        p.collectionIds.includes(
          collections.find((c) => c.slug === filters.collection)?.id ?? "",
        ),
      );
    }
    if (filters.query) {
      const q = filters.query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.artist.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }

    switch (filters.sort) {
      case "newest":
        result = result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case "title":
        result = result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "price-asc":
      case "price-desc":
      case "featured":
      default:
        result = result.sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured),
        );
        break;
    }

    return result;
  },

  getPaintingBySlug: async (slug: string) => {
    await delay();
    return paintings.find((p) => p.slug === slug) ?? null;
  },

  getPaintingById: async (id: string) => {
    await delay();
    return paintings.find((p) => p.id === id) ?? null;
  },

  getRelated: async (ids: string[]) => {
    await delay();
    return paintings.filter((p) => ids.includes(p.id));
  },

  getCategories: async () => {
    await delay();
    return categories;
  },

  getCategoryBySlug: async (slug: string) => {
    await delay();
    return categories.find((c) => c.slug === slug) ?? null;
  },

  getCollections: async () => {
    await delay();
    return collections;
  },

  getCollectionBySlug: async (slug: string) => {
    await delay();
    const collection = collections.find((c) => c.slug === slug) ?? null;
    if (!collection) return null;
    const items = paintings.filter((p) =>
      collection.paintingIds.includes(p.id),
    );
    return { collection, items };
  },

  getBestsellers: async () => {
    await delay();
    return paintings.filter((p) => p.isBestseller);
  },

  getNewArrivals: async () => {
    await delay();
    return paintings.filter((p) => p.isNew);
  },

  getFeatured: async () => {
    await delay();
    return paintings.filter((p) => p.isFeatured);
  },

  getTestimonials: async () => {
    await delay();
    return testimonials;
  },

  getFaqs: async () => {
    await delay();
    return faqs;
  },

  getGalleryStrip: async () => {
    await delay();
    return galleryStrip;
  },

  getProfile: async () => {
    await delay();
    return mockUser;
  },

  getAddresses: async () => {
    await delay();
    return mockAddresses;
  },

  getOrders: async () => {
    await delay();
    return mockOrders;
  },

  getOrderById: async (id: string) => {
    await delay();
    return mockOrders.find((o) => o.id === id || o.orderNumber === id) ?? null;
  },

  createOrder: async (
    payload: CheckoutPayload,
    items: {
      paintingId: string;
      variantId: string;
      title: string;
      variantLabel: string;
      priceLabel: string;
      quantity: number;
    }[],
  ): Promise<Order> => {
    await delay(400);
    if (
      payload.paymentMethod === "card" &&
      payload.email.toLowerCase().includes("fail@")
    ) {
      throw new Error("PAYMENT_FAILED");
    }

    return {
      id: `ord-${Date.now()}`,
      orderNumber: `[Order ${Date.now().toString().slice(-6)}]`,
      createdAt: "[Order Date]",
      status: "confirmed",
      items,
      subtotalLabel: "[Subtotal]",
      taxLabel: "[Tax]",
      shippingLabel: "[Shipping]",
      discountLabel: payload.discountCode ? "[Discount Applied]" : "[Discount]",
      totalLabel: "[Total]",
      shippingAddress: {
        id: "addr-checkout",
        label: "[Shipping]",
        ...payload.shippingAddress,
      },
      trackingNumber: "[Tracking Number]",
      trackingSteps: [
        { label: "[Order Placed]", date: "[Date]", complete: true },
        { label: "[Confirmed]", date: "[Date]", complete: true },
        { label: "[Shipped]", date: "[Date]", complete: false },
        { label: "[Delivered]", date: "[Date]", complete: false },
      ],
    };
  },
};
