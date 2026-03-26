import {Page,Locator} from '@playwright/test'

export class LoginPage {
//declare the variables
private readonly page:Page;
private readonly loginLink:Locator;
private readonly userNameInput:Locator;
private readonly passwordInput:Locator;
private readonly loginButton:Locator;

//assign the locators to elements
constructor(page:Page) 
{
    this.page=page; // this represents class LoginPage
    this.loginLink=this.page.locator("#login2");
    this.userNameInput=this.page.locator("#loginusername");
    this.passwordInput=this.page.locator("#loginpassword");
    this.loginButton=this.page.locator("button[onclick='logIn()']")
}
//Add methods to each element
async login(userName:string,password:string):Promise<void> 
{
    await this.loginLink.click()
    await this.userNameInput.fill(userName);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
}
}






//Traditional Approach of POM
//1.Declare variables(properties)
//2.Assign locators in constructor
//3.Create methods for each element
//Approach 1 (All logic inside constructor),Curly braces contain all initialization logic.



 /* import {Page,Locator} from '@playwright/test'

export class LoginPage {
 1.define the variables ( elements on a webpage)
2.Construtor - locators are initated in constructor
3.Methods (actions on elements) 

//Define the variables - these should be readonly and private

private readonly page:Page;
private readonly loginLink:Locator;
private readonly userNameInput:Locator;
private readonly passwordInput:Locator;
private readonly loginButton:Locator;


//constructor : create a constructor which is needed to initalize the object
//we will assign locators to the above variables in constructor using keyword constrcutor
//local variables in the class can be accessed using this keyword.
constructor(page:Page)
{
    this.page=page; // this represents class LoginPage
    this.loginLink=this.page.locator("#login2");
    this.userNameInput=this.page.locator("#loginusername");
    this.passwordInput=this.page.locator("#loginpassword");
    this.loginButton=this.page.locator("button[onclick='logIn()']")
} */ 
//action methods- for every element we need to add corresponding action method. page does not have action method.
//every method returns a promise so we need async and await 

 /* async clickLoginLink():Promise<void> //not returning any value but returning a promise.
{
    await this.loginLink.click();
}
async enterUserName(username:string):Promise<void>
{
    await this.userNameInput.clear();
    await this.userNameInput.fill(username);
}
async enterPassword(password:string):Promise<void>
{
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
} 

async clickOnLoginButton():Promise<void>
{
    await this.loginButton.click();
} // instead of calling four methods, we can consolidate them and call them using a single method */

/* async performLogin(username:string,password:string) // we can perform login functionality by calling just performLogin method.
{
    await this.clickLoginLink()
    await this.enterUserName(username);
    await this.enterPassword(password);
    await this.clickOnLoginButton();
}
}
 */
/* Modern approach of POM:
Skip seperate elements declarations and assign locators directly in the class body using constructor
Initialization happens in class fields, not inside constructor.
Curly braces appear differently because:
First approach: constructor contains logic → braces wrap that logic.
Second approach: constructor only uses TypeScript shortcut → logic moved outside → braces remain empty */

 /* import { Page,Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login');
  } 
  

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}
 */
