import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.itemQuantities = page.locator('[data-test="item-quantity"]');
        this.itemPrices = page.locator('[data-test="inventory-item-price"]');
        this.items = page.locator('[data-test="inventory-item"]');
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }

    async removeFromCart(name) {
        await this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .getByRole('button', { name: 'Remove' })
            .click();
    }

    async removeItems(names) {
        for (const name of names) {
            await this.removeFromCart(name);
        }
    }

    itemPrice(name) {
        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .locator('[data-test="inventory-item-price"]');
    }

    itemDescription(name) {
        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .locator('[data-test="inventory-item-desc"]');
    }

    itemQuantity(name) {
        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .locator('[data-test="item-quantity"]');
    }

    async readItems() {
        return {
            names: await this.itemNames.allTextContents(),
            prices: await this.itemPrices.allTextContents(),
            quantities: await this.itemQuantities.allTextContents(),
        };
    }
}