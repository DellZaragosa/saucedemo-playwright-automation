export class ProductsPage {
    constructor(page) {
        this.page = page;
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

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

    async removeItems(names) {
        for (const name of names) {
            await this.removeFromCart(name);
        }
    }

    async openCart() {
        await this.cartLink.click();
    }

} 