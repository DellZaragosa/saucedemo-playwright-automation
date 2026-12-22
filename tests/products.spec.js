import { test, expect } from '../fixtures/fixture';
import { pricesLowToHigh, allItems, twoItems } from '../data/TestData';

test('TC-PROD-001: Product list loads after login @smoke', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.items).toHaveCount(6);
    await expect(productsPage.itemNames).toHaveCount(6);
    await expect(productsPage.itemDescriptions).toHaveCount(6);
    await expect(productsPage.itemPrices).toHaveCount(6);
    await expect(productsPage.itemImages).toHaveCount(6);
    await expect(productsPage.addToCartButtons).toHaveCount(6);
});

test('TC-PROD-002: Default sort order', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.sortDropdown).toHaveValue('az');
    await expect(productsPage.itemNames).toHaveText(allItems);
});

test('TC-PROD-003: Sort Name (Z to A)', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.sortDropdown).toHaveValue('az'); // Precondition: the default sort is A to Z

    await productsPage.sortDropdown.selectOption('za');

    await expect(productsPage.itemNames).toHaveText([...allItems].reverse());
});

test('TC-PROD-004: Sort Price (low to high) @smoke', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.sortDropdown).toHaveValue('az'); // Precondition: the default sort is A to Z

    await productsPage.sortDropdown.selectOption('lohi');

    await expect(productsPage.itemPrices).toHaveText(pricesLowToHigh);
});

test('TC-PROD-005: Sort Price (high to low)', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.sortDropdown).toHaveValue('az'); // Precondition: the default sort is A to Z
    
    await productsPage.sortDropdown.selectOption('hilo');

    await expect(productsPage.itemPrices).toHaveText([...pricesLowToHigh].reverse());
});

test('TC-PROD-006: Equal prices keep a stable order', async ({ loggedInPage, productsPage }) => {
    const boltTShirt = allItems[2];
    const redTShirt = allItems[5];

    for (let sort = 1; sort <= 3; sort++) {
        await productsPage.sortDropdown.selectOption('az');
        await productsPage.sortDropdown.selectOption('lohi');

        // Behavior recorded: Equal prices keep the same order on every sort
        await expect(productsPage.itemPrices).toHaveText(pricesLowToHigh);
        await expect(productsPage.itemNames.nth(2)).toHaveText(boltTShirt);
        await expect(productsPage.itemNames.nth(3)).toHaveText(redTShirt);
    }
});

test('TC-PROD-009: Add to cart button changes state @smoke', async ({ loggedInPage, productsPage }) => {
    const itemName = twoItems[0];

    await productsPage.addToCart(itemName);

    await expect(productsPage.removeButtons).toHaveCount(1);
    await expect(productsPage.addToCartButtons).toHaveCount(5);
    await expect(productsPage.cartBadge).toHaveText('1');
});

test('TC-PROD-010: Sort choice kept after navigating', async ({ loggedInPage, productsPage, productDetailsPage }) => {
    const itemName = twoItems[0];

    await productsPage.sortDropdown.selectOption('hilo');
    await expect(productsPage.sortDropdown).toHaveValue('hilo'); // Precondition: the sort was applied
    
    await productsPage.openDetails(itemName);
    await productDetailsPage.backToProductsButton.click();
    
    // Behavior recorded: The sort choice is not kept after navigating.
    await expect(productsPage.sortDropdown).toHaveValue('az');
    await expect(productsPage.itemNames).toHaveText(allItems);
});