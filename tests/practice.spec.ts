import {test,expect,Locator} from '@playwright/test';

test("practice test",async({page})=>{
    await page.goto('http://127.0.0.1:5500/tests/app.html')
    await expect(page.getByRole("heading",{name:"Playwright Locator Practice Page"})).toBeVisible();

    await page.getByRole("button",{name:"Submit"}).click();

    await page.getByRole("link",{name:"Go to Section 1"}).click();

    await expect(page.getByText("Welcome to the Playwright locator practice page.")).toBeVisible();
    await expect(page.getByText("Click the button below to reveal a hidden message")).toBeVisible();

    await page.getByRole("button",{name:"Show Message"}).click();
    await expect(page.getByText("You found the hidden message!")).toBeVisible();

    await page.getByLabel('Username:').fill("Mohana");
    await page.getByLabel('Password:').fill("Testing@123");
    await page.getByPlaceholder("Enter your email").fill('abc@example.com');
    await page.getByPlaceholder("Search here").fill("Playwright");
    await expect(page.getByAltText("Sample placeholder image")).toBeVisible();

    await page.getByRole("button",{name:"Download"}).click();
    await expect(page.getByText("Preferences")).toBeVisible();

    await page.getByLabel("Subscribe to newsletter").check();
    await expect(page.getByLabel("Subscribe to newsletter")).toBeChecked();

    await page.getByRole("radio",{name:"Male",exact:true}).check();
    await expect(page.getByRole("radio",{name:"Male",exact:true})).toBeChecked();
    await page.getByLabel("Female").check();
    await expect(page.getByLabel("Female")).toBeChecked();


    await expect(page.getByText("First item")).toBeVisible();
    await expect(page.getByText("Second item")).toBeVisible();
    await expect(page.getByText("Third item")).toBeVisible();

    await expect(page.getByRole("columnheader",{name:"Language"})).toBeVisible();
    await expect(page.getByRole("columnheader",{name:"Creator"})).toBeVisible();

        await expect(page.getByRole("cell",{name:"Python"})).toBeVisible();
        await expect(page.getByRole("cell",{name:"JavaScript"})).toBeVisible();
        await expect(page.getByRole("cell",{name:"Guido van Rossum"})).toBeVisible();
        await expect(page.getByRole("cell",{name:"Brendan Eich"})).toBeVisible();

        });


    
    