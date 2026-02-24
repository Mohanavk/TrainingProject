import{test,expect} from "@playwright/test";

//fixture: global variable , eg: page, browser, context, locator.it is acceessible though out palywright project. 
//page means the browser page, it is a fixture provided by playwright, it is used to interact with the web page, 
// such as navigating to a URL, clicking on elements, filling out forms, etc.
//page is subset of browser context, it is a single tab in the browser, it is used to interact with the web page,
//while browser context is a container for multiple pages, it is used to manage multiple tabs in the browser, 
//it is also used to manage cookies, local storage, etc.

//sync and async: sync means the code is executed in order, java and python.
//  while async means the code is executed in parallel, javascript and typescript.
//async means the code is executed in parallel, it is used to improve the performance of the code, 
// it is used to avoid blocking the main thread, it is used to handle multiple tasks at the same time, it is used to handle I/O operations,
//  it is used to handle network requests, it is used to handle timers, etc.
//async functions are defined using the async keyword, they return a promise, they can be awaited using the await keyword, 
// they can be used with try/catch blocks to handle errors, they can be used with .then() and .catch() methods to handle promises, etc.

//await is used to wait for a promise to resolve, it is used to handle asynchronous operations, it is used to avoid blocking the main thread,


test("title", async ({page})=>{

    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveURL("https://www.saucedemo.com/")
    
    await expect (page).toHaveTitle("Swag Labs"); // assertion to check if the title of the page is "Swag labs"
    let titleP:string=await page.title();
   console.log("Title of the page is :", titleP);


})