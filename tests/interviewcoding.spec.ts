import{test,expect} from '@playwright/test';

test("launch a url",async({page})=>{

    await page.goto("https://example.com");
    await expect(page).toHaveURL("https://example.com/"); // assertion to check if the URL of the page is "https://example.com/"

await page.getByRole("button",{name:"Login"}).click();


// await page.getByLabel("Username").fill("testuser");
await page.getByLabel("Password").fill("Test");
await page.getByRole("button",{name:"Submit"}).click();
    await expect (page.getByText("login successfull")).toBeVisible();
});