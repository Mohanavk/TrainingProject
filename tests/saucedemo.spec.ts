import{test,expect,Locator} from '@playwright/test';

test("verify saucedemo page",async({page})=>{


    await page.goto("https://www.saucedemo.com/");

   

    //* * //Login
    await page.locator('[data-test="username"]').fill("standard_user")
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    //verify login success
    await expect(page).toHaveURL(/inventory/)
    await expect(page.getByText("Swag Labs")).toBeVisible();
    await expect(page.locator('.title')).toHaveText("Products")

     //count number of products on the page
    const products=page.locator('[data-test="inventory-item"]');//capturing all elements on the page. 
    // each product on this page has this class
    const productCount=await products.count()
    await expect(products).toHaveCount(6);
   

    
     //console.log("Total Products:" ,productCount)
    const productNames=await page.locator('[data-test="inventory-item-name"]').allTextContents();
    console.log("List of Products:", productNames); 

  //const products= page.locator('[data-test="inventory-item"]')//each product has this class
const productsCount=await products.count() // counts elements 
console.log("Total Products:",productsCount); //prints number of elements

for(let i=0;i<productsCount;i++) //products.nth(i)-access each prodcuts using index
{
    const productNames=await products.nth(i).locator('[data-test="inventory-item-name"]').allTextContents() //gets text inside the element
    console.log("Product Names are:",productNames)
}

});
  
//allTextContents,internally loops through all matchoing elements 
// and returns their text as  an array so we dont need to write for loop. use it when you jyst need values and no complext login
//use for loop when you need to validate each item, index based logic and need conditions. */