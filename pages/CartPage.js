import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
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
}