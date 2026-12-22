import { test, expect } from '../fixtures/fixture';
import { allItems, twoItems } from '../data/TestData';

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
    await productsPage.sortDropdown.selectOption('lohi');

    await expect(productsPage.itemPrices).toHaveText(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
});

test('TC-PROD-005: Sort Price (high to low)', async ({ loggedInPage, productsPage }) => {
    await expect(productsPage.sortDropdown).toHaveValue('az'); // Precondition: the default sort is A to Z
    
    await productsPage.sortDropdown.selectOption('hilo');

    await expect(productsPage.itemPrices).toHaveText(['$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99']);
});

test('TC-PROD-009: Add to cart button changes state @smoke', async ({ loggedInPage, productsPage }) => {
    const itemName = twoItems[0];

    await productsPage.addToCart(itemName);

    await expect(productsPage.removeButtons).toHaveCount(1);
    await expect(productsPage.addToCartButtons).toHaveCount(5);
    await expect(productsPage.cartBadge).toHaveText('1');
});