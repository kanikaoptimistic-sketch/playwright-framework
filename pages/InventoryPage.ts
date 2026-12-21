import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class InventoryPage extends BasePage {
  readonly path = '/inventory.html';
  readonly header = new HeaderComponent(this.page);       // composition

  readonly items = this.page.getByTestId('inventory-item');
  readonly prices = this.page.getByTestId('inventory-item-price');
  readonly sortDropdown = this.page.getByTestId('product-sort-container');

  async addToCart(productName: string) {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }
  productCard(productName: string) {
    return this.items.filter({ hasText: productName });
  }
  removeButton(productName: string) {
    return this.productCard(productName).getByRole('button', { name: 'Remove' });
  }
}