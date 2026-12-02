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

    async addItems(names) {
        for (const name of names) {
            await this.addToCart(name);
        }
    }

    async openCart() {
        await this.cartLink.click();
    }

} 