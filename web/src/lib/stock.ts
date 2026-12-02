// Items at or below this count need re-ordering.
export const LOW_STOCK_THRESHOLD = 10;

// Single source of truth for "low stock", used by the item card and the page header.
export const isLowStock = (count: number) => count <= LOW_STOCK_THRESHOLD;
