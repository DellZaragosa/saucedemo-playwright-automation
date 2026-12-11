import { BasePage } from "./BasePage"

export class CheckoutOverviewPage extends BasePage {
    constructor(page) {
        super(page);
        this.items = page.locator('[data-test="inventory-item"]');
        this.finishButton = page.getByRole('button', { name: 'Finish' });
    }
}