import{test,expect,Locator} from '@playwright/test';

test("Verify CSS locator",async({page})=>{

// Relative CSS locators
    await page.goto("https://demowebshop.tricentis.com/")

    //Tag and ID

   // await expect(page.locator("input#small-searchterms")).toBeVisible();
    //await page.locator("input#small-searchterms").fill("T-shirts"); //to fill in the search box with the text "T-shirts"

   //await page.waitForTimeout(5000); //to wait for 5 seconds before closing the browser, it is used to see the result of the test execution before closing the browser.

   //tag.class

   //await page.locator(".search-box-text").fill("T-shirts");
   //await page.waitForTimeout(5000);

   //tag[attribute='value']

    //await page.locator("[name='q']").fill("T-shirts");

    //tag with class and attribute
    await page.locator(".search-box-text[name='q']").fill("T-shirts");

    //await page.waitForTimeout(5000);


});