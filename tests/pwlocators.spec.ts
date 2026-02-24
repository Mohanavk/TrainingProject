/*
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).*/

//DOM- Document object model. It is an API interface provided by browser.



    //1.page.getByAltText() to locate an element, usually image, by its text alternative.
     // Locator is a fixture provided by playwright, 
    // it is used to locate elements on the web page, it is used to interact with the elements on the web page, such as clicking on elements, 
    // filling out forms, etc.
    import{test, expect,Locator} from '@playwright/test';

    test("Verify PW built in locators",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");
    //const logo:Locator= page.getByAltText('nopCommerce demo store')
    //await expect(logo).toBeVisible();
    await expect(page.getByAltText('nopCommerce demo store')).toBeVisible();
    


 //2. page.getByText()- to locate by text content. to check the visibility of the text on the web page. 
 //text can be substring, exact string
 //visiblle text and not clickable text- text with p tag ,div tag, span tag, etc.
 //<p>welcom</p>,<div>hellow</div>,<span>hi</span>
 //to find non interactice text on the web page, we can use page.getByText() locator.

 await expect(page.getByText("Welcome to our store")).toBeVisible();//full string match
 //await expect(page.getByText("Welcome to ")).toBeVisible(); //substring match
 //await expect(page.getByText("WELCOME TO OUR STORE ")).toBeVisible(); //does not match because of case sensitivity and extra space
 //await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible(); //regular expression match, it is case insensitive and it ignores extra spaces


//3.page.getByRole()- if elements are interactive like buttons, links,dropdwons,checkboxes,text fields.

await page.getByRole("link",{name:"Register"}).click(); //to click on the register link
//await expect(page.getByRole("heading",{name:'Register'})).toBeVisible(); //to check the visibility of the heading on the register page

//4. page.getByLabel() used for forms, to fill in the data in the form fields, to checkbox,to locate the form fields by their associated label's text.

await page.getByLabel('First Name:').fill("John");
await page.getByLabel('Last Name:').fill("Doe");
await page.getByLabel('Email:').fill("abc@gmail.com");

5. //page.getByPlaceholder();input boxes, search boxes, to locate an input by placeholder. Placeholder is an attribute of an Element.apply
// best for inputs without a label but having a palceholder.

await page.getByPlaceholder(" Search Store").fill("Laptop"); //to fill in the search box with the text "Laptop"
6.// page.getByTitle() to locate an element by its title attribute. It is used to locate elements that have a title attribute, such as links, buttons, etc.
// .when your element has a meanigful title attribute use thisl ocator.

await expect(page.getByTitle("Home page link")).toHaveText("Home"); //to locate and assert that this link is having this text "Home"

7. //page.getByTestid() to locate an element based on its data-testid attribute (other attributes can be configured). 
// It is used to locate elements that have a data-testid attribute, such as links, buttons, etc. It is used for testing purposes, 
// it is not used in production code.
// it is used to locate elements that are not easily locatable by other locators, such as dynamic elements, elements with no unique attributes, etc.
//when text or roel absed locators are not stable, this locator is best to use, but it should be used as a last resort, 
// because it is not a good practice to add test specific attributes in the production code.

await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com"); //to fill in the email field with the text "

})