import{test,expect} from '@playwright/test'

test("Uplaoding single file",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")

await page.locator("#singleFileInput").setInputFiles("uploads/sample.pdf") //attach the file
await page.getByRole('button', { name: 'Upload Single File' }).click();//uploads the file

//validation
const mesg = await page.locator("#singleFileStatus").textContent();
expect(mesg).toContain("sample.pdf");
console.log("Uploaded single file sucessfully....");

await page.waitForTimeout(5000);


})

test.only("Uplaoding multiple files",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")

await page.locator("#multipleFilesInput").setInputFiles(["uploads/sample2.txt","uploads/sample3.txt","uploads/sample4.txt"])
await page.getByRole('button', { name: 'Upload Multiple Files' }).click();//uploads the file

//validation
const mesg1 = await page.locator("#multipleFilesStatus").textContent();
expect(mesg1).toContain("sample3.txt")
expect(mesg1).toContain("sample4.txt")
console.log("Uploaded multiple files sucessfully....");
})