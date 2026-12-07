import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
    async addToCart(name) {
        await this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .getByRole('button', { name: 'Add to cart' })
            .click();
    }

    async removeFromCart(name) {
        await this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .getByRole('button', { name: 'Remove' })
            .click();
    }

    async addItems(names) {
        for (const name of names) {
            await this.addToCart(name);
        }
    }

    async openDetails(name) {
        await this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .locator('[data-test="inventory-item-name"]')
            .click();
    }   
} 