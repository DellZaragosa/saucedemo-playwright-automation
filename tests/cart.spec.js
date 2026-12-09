import { test, expect } from '../fixtures/fixture';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { threeItems, twoItems, allItems, users } from '../data/TestData';

test('TC-CART-001: Added item appears in cart with correct details @smoke', async ({ loggedInPage: page }) => {
    const product = page.locator('[data-test="inventory-item"]').first();
    const name = await product.locator('[data-test="inventory-item-name"]').textContent();
    const description = await product.locator('[data-test="inventory-item-desc"]').textContent();
    const price = await product.locator('[data-test="inventory-item-price"]').textContent();
    const cartItem = page.locator('[data-test="inventory-item"]');
    
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('button', { name: 'Remove' }).first()).toBeVisible();
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    await expect(cartItem).toHaveCount(1);
    await expect(cartItem.locator('[data-test="item-quantity"]')).toHaveText('1');
    await expect(cartItem.locator('[data-test="inventory-item-name"]')).toHaveText(name);
    await expect(cartItem.locator('[data-test="inventory-item-desc"]')).toHaveText(description);
    await expect(cartItem.locator('[data-test="inventory-item-price"]')).toHaveText(price);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test('TC-CART-002: Add multiple items to cart', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addItems(threeItems);
    await expect(productsPage.cartBadge).toHaveText('3');

    await productsPage.openCart();

    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(threeItems);
});

test('TC-CART-003: Remove item from the Cart page', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addItems(twoItems);
    await expect(productsPage.cartBadge).toHaveText('2');

    await productsPage.openCart();
    await cartPage.removeFromCart(twoItems[0]);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([twoItems[1]]);
    await expect(cartPage.cartBadge).toHaveText('1');
});

test('TC-CART-004: Remove item using Remove button on Products page', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const itemName = twoItems[0];
    
    await productsPage.addToCart(itemName);
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.removeFromCart(itemName);

    await expect(page
        .locator('[data-test="inventory-item"]')
        .filter({ hasText: itemName })
        .getByRole('button', { name: 'Add to cart' }))
        .toBeVisible();

    await expect(productsPage.cartBadge).toBeHidden();
});

test('TC-CART-005: Remove all items leaves an empty cart', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addItems(twoItems);
    await expect(productsPage.cartBadge).toHaveText('2');

    await productsPage.openCart();
    await expect(page).toHaveURL(/cart/); // Confirms the cart page opened

    await cartPage.removeItems(twoItems);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
    await expect(cartPage.cartBadge).toBeHidden();
});

test('TC-CART-006: Cart persists after page refresh', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addItems(twoItems);
    await expect(productsPage.cartBadge).toHaveText('2');

    await productsPage.openCart();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);

    await page.reload();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(twoItems);
    await expect(cartPage.cartBadge).toHaveText('2');
});

test('TC-CART-007: Cart persists when navigating between pages', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const itemName = twoItems[0];

    await productsPage.addToCart(itemName);
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openCart();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);

    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/inventory/); // Confirms the products page opened
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openDetails(itemName);
    await expect(page).toHaveURL(/inventory-item/); // Confirms the details page opened
    await expect(productDetailsPage.cartBadge).toHaveText('1');

    await productDetailsPage.openCart();
    await expect(page).toHaveURL(/cart/); // Confirms the cart page opened

    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(itemName);
    await expect(cartPage.cartBadge).toHaveText('1');
});

test('TC-CART-008: Cart price matches product list price', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const bikeLight = twoItems[1];
    const bikeLightPrice = await page
        .locator('[data-test="inventory-item"]')
        .filter({ hasText: bikeLight })
        .locator('[data-test="inventory-item-price"]');

    const listPrice = await bikeLightPrice.textContent();
    
    await productsPage.addToCart(bikeLight);
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openCart();
    await expect(page).toHaveURL(/cart/); // Confirms the cart page opened

    await expect(bikeLightPrice).toHaveText(listPrice);
});

test('TC-CART-009: Add item from product details page', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const itemName = twoItems[0];

    await productsPage.openDetails(itemName);
    await expect(page).toHaveURL(/inventory-item/);
    
    // Wait for the details page content
    await expect(page.getByRole('button', { name: 'Back to products '})).toBeVisible();

    await productDetailsPage.addToCartButton.click();
    await expect(productDetailsPage.removeButton).toBeVisible();
    await expect(productDetailsPage.cartBadge).toHaveText('1');

    await productDetailsPage.openCart();
    await expect(page).toHaveURL(/cart/); // Confirms the cart page opened
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([itemName]);
});

test('TC-CART-010: Checkout with an empty cart', async ({ loggedInPage: page }) => {
    test.fail(true, 'BUG-001: Checkout can be completed with an empty cart');

    const productsPage = new ProductsPage(page);

    await expect(productsPage.cartBadge).toHaveCount(0);

    await productsPage.openCart();
    await expect(page).toHaveURL(/cart/);

    await page.getByRole('button', { name: 'Checkout' }).click();

    // Correct behavior: checkout is blocked, so the user stays on the cart page
    await expect(page).toHaveURL(/cart/);
});

test('TC-CART-011: Cart contents after logout and login', async ({ loggedInPage: page }) => {
    const productsPage = new ProductsPage(page);
    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);
    const itemName = twoItems[0];

    await productsPage.addToCart(itemName);
    await expect(productsPage.cartBadge).toHaveText('1');

    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('/');

    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory/);

    await productsPage.openCart();
    await expect(page).toHaveURL(/cart/);

    // Behavior recorded: The cart is kept after logout and login
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([itemName]);
    await expect(cartPage.cartBadge).toHaveText('1');
});

test('TC-CART-012: Add and remove items as problem_user', async ({ page }) => {
    test.fail(true, 'BUG-002: Three products cannot be added to the cart as problem_user');

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(users.problem.username, users.problem.password);
    await expect(page).toHaveURL(/inventory/);

    await productsPage.addItems(allItems);

    // Correct behavior: all six products are added
    await expect(productsPage.cartBadge).toHaveText('6');

    await productsPage.openCart();
    await expect(page).toHaveURL(/cart/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(allItems);

    await cartPage.removeFromCart(allItems[0]);
    await expect(cartPage.cartBadge).toHaveText('5');
});