import{test,expect,Locator} from '@playwright/test';

test ("Radio Button Actions",async({page})=>
    {
await page.goto("https://testautomationpractice.blogspot.com/");
async function selectGender(gender: 'Male' | 'Female') {
  const radio = page.getByRole('radio', { name: gender });
  await radio.check();
  await expect(radio).toBeChecked();
  await selectGender(page, 'Female');
}
await page.waitForTimeout(5000);


});
