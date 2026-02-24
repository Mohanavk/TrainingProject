import{test,expect,Locator} from '@playwright/test';

test("Verify the new html page",async({page})=>{

    
await page.goto("http://127.0.0.1:5500/tests/new.html");
await expect(page).toHaveURL("http://127.0.0.1:5500/tests/new.html")

await expect(page.getByText("Welcome to the Playwright Practice Area")).toBeVisible();

await expect(page.getByText("This page contains various elements for you to practice test automation with Playwright and TypeScript")).toBeVisible();
await expect(page.getByRole("heading",{name:"User Input Form"})).toBeVisible();
await page.getByLabel("username").fill("alex");
await page.getByLabel("password").fill("test");
await page.getByRole("button",{name:"Log In"}).click();
await expect(page.getByText("Login successful!")).toBeVisible();

await expect(page.getByText("Choices")).toBeVisible();

await page.getByLabel("I accept the terms and conditions").check();
await expect(page.getByLabel("I accept the terms and conditions")).toBeChecked()

//await expect(page.getByText("Select your favorite color")).toBeVisisble();


});