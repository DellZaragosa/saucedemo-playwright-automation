import { BasePage } from './BasePage';

export class CheckoutOverviewPage extends BasePage {
    constructor(page) {
        super(page);
        this.items = page.locator('[data-test="inventory-item"]');
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.itemQuantities = page.locator('[data-test="item-quantity"]');
        this.itemPrices = page.locator('[data-test="inventory-item-price"]');
        this.subTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    }

    async readItems() {
        return {
            names: await this.itemNames.allTextContents(),
            prices: await this.itemPrices.allTextContents(),
            quantities: await this.itemQuantities.allTextContents(),
        };
    }
}