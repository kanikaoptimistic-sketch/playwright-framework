import { BasePage } from "./BasePage";
import { HeaderComponent } from "./components/HeaderComponent";

export class CheckOutPage extends BasePage{
readonly path='/checkout-step-one.html';
readonly header=new HeaderComponent(this.page);

readonly firstName=this.page.getByTestId("firstName");
readonly lastName=this.page.getByTestId("lastName");
readonly postalCode=this.page.getByTestId("postalCode");

readonly continueButton=this.page.getByRole('button',{name:'Continue'});
readonly errorMessage = this.page.getByTestId('error');
readonly finishButton=this.page.getByRole('button',{name:'Finish'});

readonly completeHeader = this.page.getByTestId('complete-header');

async fillDetails(first:string,last:string,postal:string)
{
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postal);
    await this.continueButton.click();
}

async finish()
{
 await this.finishButton.click();
}
}

