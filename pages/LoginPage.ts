import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly path = '/';

  readonly username = this.page.getByTestId('username');
  readonly password = this.page.getByTestId('password');
  readonly loginButton = this.page.getByRole('button', { name: 'Login' });
  readonly errorMessage = this.page.getByTestId('error');

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }
}