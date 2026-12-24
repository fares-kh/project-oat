import type { Product } from "@/data/products";

type ProductWithAvailability = Pick<Product, "availableFrom" | "availableUntil">;

export function isProductAvailableForDate(
  product: ProductWithAvailability,
  date: Date,
): boolean {
  const deliveryDate = new Date(date);
  deliveryDate.setHours(0, 0, 0, 0);

  if (product.availableFrom) {
    const availableFrom = new Date(product.availableFrom);
    availableFrom.setHours(0, 0, 0, 0);

    if (deliveryDate < availableFrom) {
      return false;
    }
  }

  if (product.availableUntil) {
    const availableUntil = new Date(product.availableUntil);
    availableUntil.setHours(23, 59, 59, 999);

    if (deliveryDate > availableUntil) {
      return false;
    }
  }

  return true;
}

export function isProductAvailableNow(
  product: ProductWithAvailability,
  now: Date = new Date(),
): boolean {
  return isProductAvailableForDate(product, now);
}

export function filterProductsAvailableForDate<T extends ProductWithAvailability>(
  items: T[],
  date: Date,
): T[] {
  return items.filter((item) => isProductAvailableForDate(item, date));
}

export function filterProductsAvailableNow<T extends ProductWithAvailability>(
  items: T[],
  now?: Date,
): T[] {
  return items.filter((item) => isProductAvailableNow(item, now));
}