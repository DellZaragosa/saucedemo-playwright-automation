import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
    constructor(page) {
        super(page);
        this.items = page.locator('[data-test="inventory-item"]');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.itemDescriptions = page.locator('[data-test="inventory-item-desc"]');
        this.itemPrices = page.locator('[data-test="inventory-item-price"]');
        this.itemImages = this.items.getByRole('img');
        this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.removeButtons = page.getByRole('button', { name: 'Remove' });
    }

    addToCartButton(name) {
        return this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: name })
            .getByRole('button', { name: 'Add to cart' });
    }

    async addToCart(name) {
        await this.addToCartButton(name).click();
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
} 