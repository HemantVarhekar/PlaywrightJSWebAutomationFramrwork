const {test, expect} = require('@playwright/test');


test('@Browser context Automation test', async ({browser})=>{

    //playwrgight test code goes here

    //launch the browser
    // Create a new browser context with a specific viewport size
    const context = await browser.newContext();

    // Create a new page within the browser context
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page).toHaveTitle(/LoginPage/);

    //locator constants
    const username = page.locator('#username');
    const password = page.locator("[type='password']"); 
    const signInBtn = page.locator("[id= 'signInBtn']");
    const errorMessage = page.locator("[style*= 'block']");
    const cardTitles = page.locator(".card-body a");

    //playwright locators are mostly CSS and Xpath selectors
    //to enter anything in the input field we can use the fill method or type method
    //latest method is to use the fill method which is faster than type method

    await page.locator('#username').fill('rahulshetty'); //fill the username field
    await page.locator("[type='password']").fill('learning'); 
    await page.locator("[id= 'signInBtn']").click(); //click on the sign in button

    //wait for the error the show
    //wait for the error message to show up

    console.log (await page.locator("[style*= 'block']").textContent());
    await expect(page.locator("[style*= 'block']")).toContainText('Incorrect username/password');

    //to erase the existng content there in editbox we can use the fill method again
    await username.fill(''); //fill the username field
    await password.fill(''); //fill the password field
    await username.fill('rahulshettyacademy'); 
    await password.fill('learning');

    //radio button and checkbox handling in playwright



    await signInBtn.click(); //click on the sign in button

    // As there are 4 tile we can use nth method to get the nth element of the locator here nth(0) will give the first element of the locator
    console.log(await cardTitles.nth(0).textContent()); //get the text content of the title
    //WE can also use the first method to get the first element of the locator
    console.log(await cardTitles.first().textContent());

    const allTitles = await cardTitles.allTextContents(); //get all the text content of the titles
    console.log(allTitles); //get all the text content of the titles







    



});

test('@first playwright test homework', async ({browser})=>{

    //launch the browser
    // Create a new browser context with a specific viewport size
    const context = await browser.newContext();

    // Create a new page within the browser context
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    await expect(page).toHaveTitle(/Shop/);
    //locator constants
    const username = page.locator('#userEmail')
    const password = page.locator("[type='password']");
    const signInBtn = page.locator(".btn-block");
    const cardTitles = page.locator(".card-body b");

    await username.fill('varhekarhemant2015@gmail.com')
    await password.fill('Test@1234')
    await signInBtn.click(); //click on the sign in button

  //  console.log(await cardTitles.first().textContent()); //click on the first card title
   // console.log(await cardTitles.nth(0).textContent()); //click on the first card title
   // await page.waitForLoadState('networkidle'); //wait for the page to load
    //Another approach to wait for page to load is wait for method using first methood if there are more than one element in the locator
    await cardTitles.first().waitFor();



    const allTitles = await cardTitles.allTextContents(); //get all the text content of the titles
    console.log(allTitles); //get all the text content of the titles



});


test('@UI Controls checkbox and radio buttonm', async ({page})=>{

    //playwrgight test code goes here


    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page).toHaveTitle(/LoginPage/);

    //locator constants
    const username = page.locator('#username');
    const password = page.locator("[type='password']"); 
    const signInBtn = page.locator("[id= 'signInBtn']");
    const errorMessage = page.locator("[style*= 'block']");
    const cardTitles = page.locator(".card-body a");
    const dropdown = page.locator("select.form-control");
    const radioButton1 = page.locator(".radiotextsty");
    const popupOkeyBtn = page.locator("#okayBtn");
    const checkbox = page.locator("#terms"); //locator for the checkbox
    const blinkingText = page.locator("[href*='documents-request']"); //locator for the blinking text

    await username.fill(''); //fill the username field
    await password.fill(''); //fill the password field
    await username.fill('rahulshettyacademy'); 
    await password.fill('learning');
    await dropdown.selectOption("consult");
    await page.pause() //select option 2 from the dropdown
    await radioButton1.first().click(); 
    await page.pause() //click on the first radio button
    await radioButton1.last().click(); 
    //assertion to check if the radio button is selected or not
   console.log (expect(await radioButton1.last()).toBeChecked())//check if the radio button is checked or not
    await console.log(  radioButton1.last().isChecked()); //check if the radio button is checked or not
    
    await popupOkeyBtn.click(); //click on the ok button of the popup
    //click on the ok button of the popup

    await checkbox.click(); //click on the checkbox
    await expect(checkbox).toBeChecked(); //check if the checkbox is checked or not

    await checkbox.uncheck(); //uncheck the checkbox
    expect( await checkbox.isChecked()).toBeFalsy(); //check if the checkbox is unchecked or not

    await expect(blinkingText).toHaveAttribute('class', 'blinkingText');



});


test('@test Only child windows', async ({browser})=>{
    const context = await browser.newContext();

    // Create a new page within the browser context
    const page = await context.newPage();
    
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page).toHaveTitle(/LoginPage/);

    //locator constants here
    const blinkingText = page.locator("[href*='documents-request']"); //locator for the blinking text
    const username = page.locator('#username');
   
   
    //code here
    //to open the new page we need to click on the blinking text
    //promise all is the method to wait for multiple events to happen at the same time so that there should not be any sync issues
    const [newPage] = await Promise.all(
    [
    context.waitForEvent('page'),//wait for the new page to open different states of js code to be executed pending,rejected,fulfilled
    blinkingText.click(),  //click on the blinking text
    ])

  //  await newPage.waitForLoadState('networkidle'); //wait for the new page to load
    await newPage.bringToFront(); //bring the new page to front
    //wait for 2 seconds
    const getTextonNewpage =  newPage.locator(".red");
    await getTextonNewpage.waitFor(); 
   let  text = await getTextonNewpage.textContent(); //get the text content of the new page
   console.log(text); //print the text content of the new page
   //lets split the string to get the value from String
   const splitText = text.split(" ")[4]; //split the text to get the value from the string = "mentor@rahulshettyacademy.com"
   
   console.log(splitText); //print the value from the string
   await username.fill(splitText); //fill the username field with the value from the string


   
    




});

test('@How to Abort the network call in playwright', async ({browser})=>{

    //playwrgight test code goes here

    //launch the browser
    // Create a new browser context with a specific viewport size
    const context = await browser.newContext();

    // Create a new page within the browser context
    const page = await context.newPage();
       
    // to log all the request URL in the console
    // this will log all the request URL in the console
    page.on('request',request => {
        console.log(request.url()); 
       })

     page.on ('response' ,response =>{
        console.log(response.url()); //this will log all the response URL in the console
        console.log(response.status()); //this will log the status code of the response
        console.log(response.statusText()); //this will log the status text of the response
     })  
      //locator constants
    const username = page.locator('#username');
    const password = page.locator("[type='password']"); 
    const signInBtn = page.locator("[id= 'signInBtn']");
    const errorMessage = page.locator("[style*= 'block']");
    const cardTitles = page.locator(".card-body a");

   // page.route("**/*.css", route => route.abort()); //abort all the css files to load
    page.route("**/*.{jpg,png,jpeg}", route => route.abort()); //abort all the jpg files to load
   
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await expect(page).toHaveTitle(/LoginPage/);

  
    //playwright locators are mostly CSS and Xpath selectors
    //to enter anything in the input field we can use the fill method or type method
    //latest method is to use the fill method which is faster than type method

    await page.locator('#username').fill('rahulshetty'); //fill the username field
    await page.locator("[type='password']").fill('learning'); 
    await page.locator("[id= 'signInBtn']").click(); //click on the sign in button

    //wait for the error the show
    //wait for the error message to show up

    console.log (await page.locator("[style*= 'block']").textContent());
    await expect(page.locator("[style*= 'block']")).toContainText('Incorrect username/password');

    //to erase the existng content there in editbox we can use the fill method again
    await username.fill(''); //fill the username field
    await password.fill(''); //fill the password field
    await username.fill('rahulshettyacademy'); 
    await password.fill('learning');

    //radio button and checkbox handling in playwright



    await signInBtn.click(); //click on the sign in button

    // As there are 4 tile we can use nth method to get the nth element of the locator here nth(0) will give the first element of the locator
    console.log(await cardTitles.nth(0).textContent()); //get the text content of the title
    //WE can also use the first method to get the first element of the locator
    console.log(await cardTitles.first().textContent());

    const allTitles = await cardTitles.allTextContents(); //get all the text content of the titles
    console.log(allTitles); //get all the text content of the titles







    



});