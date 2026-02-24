import{test,expect,Locator} from '@playwright/test';

//Different actions performed on the text input box on the web page,  are as follows:

//.lauch the url of the web page
//assertion to check the URL of the page
//locate the text box using locator
//assertion to check if the text box is visible on the page
//assertion to check if the text box is enabled and can be interacted with
//captruing value of  maxlength attribute of an Name element
//assertion to check if the maxlength attribute of the name text box is 15
//fill the text box with some value using fill() method
//assertion to check if the text box is filled with the value "John"

//Text Input
//Radio Buttons
//CheckBoxes


test("Text Input Actions",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")
await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
 const nameTextBox: Locator=page.locator('#name');//locate the text box using locator
await expect(nameTextBox).toBeVisible(); //assertion to check if the text box is visible on the page
await expect(nameTextBox).toBeEnabled(); //assertion to check if the text box is enabled and can be interacted with

//captruing value of  maxlength attribute of an Name element
const maxLength: string | null = await nameTextBox.getAttribute('maxlength');
expect(maxLength).toBe("15"); //assertion to check if the maxlength attribute of the name text box is 15
const nameType : string|null=await nameTextBox.getAttribute("type");
expect(nameType).toBe("text"); //assertion to check if the type of the text box is text
const placeholder: string|null= await nameTextBox.getAttribute("placeholder");
expect(placeholder).toBe("Enter Name"); //assertion to check if the placeholder attribute of the text box is "Enter name"
await nameTextBox.fill("John");
expect(nameTextBox).toHaveValue("John"); //assertion to check if the text box is filled with the value "John"

//locate the Email textbox using locator

const emailTextBox :Locator=await page.getByRole("textbox",{name:"Email"});
await expect(emailTextBox).toBeVisible();
await expect(emailTextBox).toBeEnabled();

const emailMaxLength: String|null= await emailTextBox.getAttribute("maxLength");
expect(emailMaxLength).toBe("25"); //assertion to check if the maxlength attribute of the email text box is 25
const emailType:String|null= await emailTextBox.getAttribute("type");
expect(emailType).toBe("text"); //assertion to check if the type of the email text box is text
await (emailTextBox).fill("abc@123.com");
expect(emailTextBox).toHaveValue("abc@123.com");

const phoneTextBox: Locator=await page.locator("#phone");
await expect(phoneTextBox).toBeVisible();
await expect(phoneTextBox).toBeEnabled();

const phoneMaxLength: string|null=await phoneTextBox.getAttribute("maxLength");
expect(phoneMaxLength).toBe("10");
const phoneType:string|null=await phoneTextBox.getAttribute("type");
expect(phoneType).toBe("text");
await (phoneTextBox).fill("1234567890")
expect(phoneTextBox).toHaveValue("1234567890");

const addressTextBox: Locator=await page.locator("#textarea");
await expect(addressTextBox).toBeVisible();
await expect(addressTextBox).toBeEnabled();

await (addressTextBox).fill("6350, S Havana St,Englewood, CO, 80111");
expect(addressTextBox).toHaveValue("6350, S Havana St,Englewood, CO, 80111");

await page.waitForTimeout(5000);

});

// Radio Buttons are a type of input element that allows the user to select one option from a group of options.

test ("Radio Button Actions",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const maleRadio: Locator=page.locator('#male');
    const femaleRadio: Locator=page.locator("#female");

    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();
    await expect(femaleRadio).toBeVisible();
    await expect(femaleRadio).toBeEnabled();
    //expect(await maleRadio.isChecked()).toBe(false); //to check if radio button is selected or not
    await expect(maleRadio).not.toBeChecked();
    await expect(femaleRadio).not.toBeChecked();    
    //
    await maleRadio.check();
    await expect (maleRadio).toBeChecked(); // to assert male radio button is checked.
    await expect(femaleRadio).not.toBeChecked();
       
    //expect(await femaleRadio.isChecked()).toBe(false);
    await femaleRadio.check();
    await expect (femaleRadio).toBeChecked();
    await expect(maleRadio).not.toBeChecked();
      
  await page.waitForTimeout(5000);     
});

test.only("Checkbox actions",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1.select a specific checkbox using getByLabel and assert.

    //const sundayCheckbox: Locator=page.getByLabel("sunday"); //capture the label
   // await sundayCheckbox.check(); //select the element
   // await expect(sundayCheckbox).toBeChecked(); //assert the selection

    //2.Capture all checkboxes and check the lenght of the array.

  const days:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']; //string array just for storing the elements
  const checkboxes: Locator[]=days.map(index =>page.getByLabel(index)); // After applying map() on an array, it returns the  checkboxes of the elements(labels)

  //length of an array

  expect(checkboxes.length).toBe(7);

  /*//3.Select all checkboxes and assert each is checked.

  for(const checkbox of checkboxes)
  {
    await checkbox.check();
    await expect (checkbox).toBeChecked();
  };
  await page.waitForTimeout(2000);

  //4. I want to uncheck last 3 cehckboxes only. first capture , then select and assert.
 
for(const checkbox of checkboxes.slice(-3))
  {
    await checkbox.uncheck();
    await expect (checkbox).not.toBeChecked();
  };

  await page.waitForTimeout(3000);


//5. Toggle checkboxes : f checked, uncheck, if unchecked, check and assert the state flipped.

for(const checkbox of checkboxes)
  {

  if(await checkbox.isChecked())
  {
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }
  else
  {
  await checkbox.check();
  await expect(checkbox).toBeChecked();
  }
}*/
//6.select random checkboxes using index (1,3,6) and assert

 /*const indexes:number[]=[1,3,6];

 for(const i of indexes)
 {
await checkboxes[i].check();
await expect(checkboxes[i]).toBeChecked();

 }*/
//7.select the checkbox based on the label:
 const weekname:string="Friday";

 for(const label of days)
 {
  if(label.toLowerCase()===weekname.toLowerCase())
  {
    const checkbox= page.getByLabel(label)
    checkbox.check();
    await expect(checkbox).toBeChecked();
  }
 }

   await page.waitForTimeout(3000);
});
