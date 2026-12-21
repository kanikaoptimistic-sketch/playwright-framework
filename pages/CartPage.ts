import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';

export class CartPage extends BasePage {
  readonly path = '/cart.html';
  readonly header = new HeaderComponent(this.page);

  readonly cartItems = this.page.getByTestId('inventory-item');
  readonly checkoutButton = this.page.getByTestId('checkout');

  async checkout() {
    await this.checkoutButton.click();
  }
}