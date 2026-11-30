export async function readItems(page) {
    return {
        names: await page.locator('[data-test="inventory-item-name"]').allTextContents(),
        prices: await page.locator('[data-test="inventory-item-price"]').allTextContents(),
        quantities: await page.locator('[data-test="item-quantity"]').allTextContents(),
    };
}

export function toNumber(text) {
    return Number(text.replace(/[^0-9.]/g, ''));
}