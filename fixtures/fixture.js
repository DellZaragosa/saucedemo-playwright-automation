import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { checkoutInfo, threeItems } from '../data/TestData';

export const test = base.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    productDetailsPage: async ({ page }, use) => {
        await use(new ProductDetailsPage(page));
    },

    infoPage: async ({ page }, use) => {
        await use(new CheckoutInfoPage(page));
    },

    overviewPage: async ({ page }, use) => {
        await use(new CheckoutOverviewPage(page));
    },

    completePage: async ({ page }, use) => {
        await use(new CheckoutCompletePage(page));
    },

    loggedInPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        
        await expect(page).toHaveURL(/inventory/);
        await use(page);
    },

    checkoutInfoPage: async ({ loggedInPage }, use) => {
        await loggedInPage.getByRole('button', { name: 'Add to cart' }).first().click();
        await loggedInPage.locator('[data-test="shopping-cart-link"]').click();
        await loggedInPage.getByRole('button', { name: 'Checkout' }).click();

        await expect(loggedInPage).toHaveURL(/checkout-step-one/);
        await use(loggedInPage);
    },

    checkoutOverviewPage: async ({ checkoutInfoPage }, use) => {
        const infoPage = new CheckoutInfoPage(checkoutInfoPage);

        await infoPage.submitInformation(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
        
        await expect(checkoutInfoPage).toHaveURL(/checkout-step-two/);
        await use(checkoutInfoPage);
    },

    orderCompletePage: async ({ checkoutOverviewPage }, use) => {
        await checkoutOverviewPage.getByRole('button', { name: 'Finish' }).click();

        await expect(checkoutOverviewPage).toHaveURL(/checkout-complete/);
        await use(checkoutOverviewPage);
    },

    threeItemCartPage: async ({ loggedInPage }, use) => {
        for (const name of threeItems) {
            await loggedInPage
                .locator('[data-test="inventory-item"]')
                .filter({ hasText: name })
                .getByRole('button', { name: 'Add to cart' })
                .click();
        }

        await loggedInPage.locator('[data-test="shopping-cart-link"]').click();

        await expect(loggedInPage).toHaveURL(/cart/);
        await expect(loggedInPage.locator('[data-test="inventory-item"]')).toHaveCount(3);
        await use(loggedInPage);
    },

    threeItemOverviewPage: async ({ threeItemCartPage }, use) => {
        const infoPage = new CheckoutInfoPage(threeItemCartPage);

        await threeItemCartPage.getByRole('button', { name: 'Checkout' }).click();
        await infoPage.submitInformation(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);

        await expect(threeItemCartPage).toHaveURL(/checkout-step-two/);
        await expect(threeItemCartPage.locator('[data-test="inventory-item"]')).toHaveCount(3);
        await use(threeItemCartPage);
    },
});

export  { expect };