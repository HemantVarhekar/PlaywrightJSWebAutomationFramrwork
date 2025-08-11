const {test, expect} = require('@playwright/test');


test.describe.configure({ mode: 'parallel' });

test('@Web popup &hidden elements page validations',async ({page})=>{


//page.goto is used to launch the page
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
//await page.goto("https://www.udemy.com/course/playwright-tutorials-automation-testing/learn/lecture/31110666#overview");
//await page.goBack();//go back to the previous page
//await page.goForward(); //go forward to the next page

//hidden elements check

const flagchecker = await page.locator("[id='displayed-text']").isVisible();

if(flagchecker){
    console.log("textbox is  is visible hide the textbox");
    await page.locator("[id='hide-textbox']").click(); //click on the hide textbox button
}
else{
    console.log("textbox is not visible show the textbox");
    await page.locator("[id='show-textbox']").click(); //click on the show textbox button
}

//another way to check if the element is visible or not is to use the isHidden method
await expect(page.locator("#displayed-text")).toBeHidden(); //check if the element is hidden
await page.locator("#show-textbox").click(); //click on the hide textbox button
await expect(page.locator("#displayed-text")).toBeVisible(); //check if the element is hidden

// alert dialog handling


await page.on('dialog',dialog => {
    console.log(dialog.message()); //log the alert message
     
    dialog.accept(); //accept the alert dialog
});

await page.locator("#confirmbtn").click();
//click on the alert button

//to hover on the element we can use the hover method
await page.locator("#mousehover").hover(); //hover on the mouse hover button
await page.locator("div.mouse-hover-content").first().waitFor(); //wait for the mouse hover content to be visible
await page.locator("div.mouse-hover-content").first().click(); //click on the first element of the mouse hover content

//tocheck the frame handling we can use the frameLocator method
const frameSwitch =  await page.frameLocator("#courses-iframe");
await frameSwitch.locator("li a[href*='lifetime-access']:visible").click(); //click on the lifetime access link in the frame

//to get the text and verifify the value
const textChecker = await frameSwitch.locator("div .text h2").textContent();
const noOfSubscriber = textChecker.split(" ")[1];
console.log(`No of subscribers are ${noOfSubscriber}`); //log the number of subscribers
await expect(frameSwitch.locator("div .text h2")).toContainText('Subscribers'); //check if the text contains Subscribers
 
})


test('@ screenshot in pllaywright & visual comparision', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');


//hidden elements check

const flagchecker = await page.locator("[id='displayed-text']").isVisible();

if(flagchecker){
    console.log("textbox is  is visible hide the textbox");
    await page.locator("[id='hide-textbox']").click(); //click on the hide textbox button
}
else{
    console.log("textbox is not visible show the textbox");
    await page.locator("[id='show-textbox']").click(); //click on the show textbox button
    await page.locator("#displayed-text").screenshot({path: 'screeshot1.png'}); //this will take a screenshot of the element
}

//another way to check if the element is visible or not is to use the isHidden method
await expect(page.locator("#displayed-text")).toBeHidden(); //check if the element is hidden

await page.locator("#show-textbox").click(); //click on the hide textbox button
await page.screenshot({path: 'screenshot.png'}); //take a screenshot of the page
await expect(page.locator("#displayed-text")).toBeVisible(); //check if the element is hidden

   })


   //visual testing means comparing the screenshot of the element with the expected screenshot
   test('@ visual testing', async({page})=>{

    await page.goto('https://www.google.com/');
   expect(await page.screenshot()).toMatchSnapshot('landing.png'); //take a screenshot of the page


   })
