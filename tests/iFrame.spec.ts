import{test,expect} from'@playwright/test'

 test("Handling iframes",async({page})=>{

await page.goto("https://the-internet.herokuapp.com/iframe");

const frame = page.frameLocator("#loginFrame");

await frame.locator("#username").fill("testuser");
await frame.locator("#password").fill("mypassword");
await frame.locator("#loginBtn").click();

 })








/* test("Handling iframes",async({page})=>{

await page.goto("https://ui.vision/demo/webtest/frames/")
/* //await page.goto("https://www.cnn.com/")

//to know the number of frames on a webpage
const frames=page.frames();
console.log("Total frames:", frames.length)
//to know the frame details
frames.forEach((frame, index) => {
console.log(`Frame ${index}: ${frame.url()}`);

}) */

/* //Approach 1: using page.frame().....
const frame=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});

if(frame){

await frame.locator("[name='mytext1']").fill("Hello")
}
else{
    console.log("Frame is null");
} */

//using page.frameLocator().....
 page.frameLocator("[src='frame_3.html']")
    
);









})
 */