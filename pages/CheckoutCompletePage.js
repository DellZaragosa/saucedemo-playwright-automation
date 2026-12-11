import { BasePage } from "./BasePage";

export class CheckoutCompletePage extends BasePage {
    constructor(page) {
        super(page);
        this.completeHeader = page.locator('[data-test="complete-header"]');
    }
}