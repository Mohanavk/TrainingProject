import{test,expect} from 'playwright/test';

//we can register a dialog handler before the action that triggers the dialog t either dialog.accept() or dialog.dismiss() it.

test( "Handling simple alerts",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    
//create an event and enable alert handling
    page.on('dialog',(dialog)=>{
        //capture the type of dialog
        console.log("Dialog type is:", dialog.type()) //this will return type pf the dialog
        expect(dialog.type()).toContain('alert');
        console.log("Dialog test:",dialog.message()) //this will return messag on the dialog
        expect(dialog.message()).toContain("I am an alert box!")
        dialog.accept()
    })


      await page.locator("#alertBtn").click() // opens dialog event


})

test( "Handling Confirm alerts",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    
//create an event and enable alert handling
    page.on('dialog',(dialog)=>{
        //capture the type of dialog
        console.log("Dialog type is:", dialog.type()) //this will return type pf the dialog
        expect(dialog.type()).toContain('confirm');
        console.log("Dialog text:",dialog.message()) //this will return messag on the dialog
        expect(dialog.message()).toContain("Press a button!")
        dialog.accept() //it will close dialog by accepting
        //dialog.dismiss() // it will close the dialog by pressing cancel.
    }) //validations need to be done outside of theevent handler


      await page.locator("#confirmBtn").click() // opens dialog event
      await page.locator("#demo").innerText();
      await expect(page.locator("#demo")).toHaveText("You pressed OK!")
      //await expect(page.locator("#demo")).toHaveText("You pressed Cancel!")

})


test.only( "Handling Prompt dialog",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const text="mohana";
//create an event and enable alert handling . Dialog handler
    page.on('dialog',(dialog)=>{
        //capture the type of dialog
        console.log("Dialog type is:", dialog.type()) //this will return type pf the dialog
        expect(dialog.type()).toContain('prompt');
        console.log("Dialog text:",dialog.message()) //this will return messag on the dialog
        expect(dialog.message()).toContain("Please enter your name:")
        
        //dialog.accept(text) //it will close dialog by accepting
        dialog.dismiss() // it will close the dialog by pressing cancel.
    })


      await page.locator("#promptBtn").click() // opens prompt dialog event
      await page.locator("#demo").innerText();
      //await expect(page.locator("#demo")).toHaveText("Hello mohana! How are you today?")
      await expect(page.locator("#demo")).toHaveText("User cancelled the prompt.")
     
      

})


