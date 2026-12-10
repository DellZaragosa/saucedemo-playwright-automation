export class BasePage {
    constructor(page) {
        this.page = page;
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.title = page.locator('[data-test="title"]');
    }

    async openCart() {
        await this.cartLink.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }
}