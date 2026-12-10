import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
    constructor(page) {
        super(page);
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.removeButton = page.getByRole('button', { name: 'Remove' });
        this.backToProductsButton = page.getByRole('button', { name: 'Back to products '});
    }
}