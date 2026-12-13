import { BasePage } from "./BasePage"

export class CheckoutOverviewPage extends BasePage {
    constructor(page) {
        super(page);
        this.items = page.locator('[data-test="inventory-item"]');
        this.finishButton = page.getByRole('button', { name: 'Finish' });
    }

    async readItems() {
        return {
            names: await this.page.locator('[data-test="inventory-item-name"]').allTextContents(),
            prices: await this.page.locator('[data-test="inventory-item-price"]').allTextContents(),
            quantities: await this.page.locator('[data-test="item-quantity"]').allTextContents(),
        };
    }
}