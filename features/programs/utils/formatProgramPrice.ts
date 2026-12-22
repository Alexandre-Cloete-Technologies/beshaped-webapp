/** Prices are Namibian dollars: "N$799.00". Same as the mobile app's `lib/program-access.ts`. */
export function formatProgramPrice(price: number | null): string | null {
    if (price == null || !Number.isFinite(price) || price <= 0) return null;
    return `N$${price.toFixed(2)}`;
}

export function pluralise(count: number, word: string): string {
    return `${count} ${word}${count === 1 ? "" : "s"}`;
}
