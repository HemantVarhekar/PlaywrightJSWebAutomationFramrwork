const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils'); //import the APIUtils class from the utils folder
const loggingPayload = {userEmail:"varhekarhemant2015@gmail.com",userPassword:"Test@1234"};
const orderPayload = {orders :[{ country :"Cuba", productOrderedId:"67962a32e2b5443b1f37537a"}]}
let response;
// This will run once before all tests  - this is an annotated hook
// It is useful for setting up global state or configurations
test.beforeAll( async ()=>{
            console.log('This will run once before all tests');
        //create a new API context for making API requests
        const apiContext =  await request.newContext();
        const APIUtilsInstance = new APiUtils(apiContext,loggingPayload); //create an instance of the APIUtils class and call the constructor with the apiContext
        response = await APIUtilsInstance.createOrder(orderPayload); //call the createOrder method of the APIUtils class to create an order
          

    });


test('@API end to end flow of ecommerce App', async ({page})=>{



    //inserting the token in the page context
    page.addInitScript(value =>{
        window.localStorage.setItem('token', value);
    },response.token ) //add the token to the local storage of the page
    
    
    //launch the browser
    // Create a new browser context with a specific viewport size
  //  const context = await browser.newContext();
    

    // Create a new page within the browser context
   // const page = await context.newPage();
     await page.goto('https://rahulshettyacademy.com/client/');
    // await expect(page).toHaveTitle(/Shop/);
    //locator constants
   
    await page.locator("[routerlink*='/myorders']").last().click(); //click on the my orders button

    //order history page
    await page.locator("text=Your Orders").waitFor(); //wait for the order history page to load
    await page.locator("tbody").waitFor(); //wait for the table body to load
    const rows =  await page.locator("tbody tr"); //get the rows of the orders
   const countrows = await rows.count(); //get the count of the orders
    console.log(`number of rows of orders: ${countrows}`); //log the count of the orders

    for ( let i = 0 ; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent(); //get the text content of the order id
        console.log(rowOrderId); //log the order id text content
        if(response.orderID.includes(rowOrderId)) //if the order id text content is equal to the final order id
        {
            console.log('Order is available in order history'); //log the message
            await rows.nth(i).locator("button").first().click(); //click on the order id button
            break; //break the loop after finding the order id
        }


    }

    //order Summary page
    await page.locator("text= order summary ").waitFor();
    await page.pause();
    expect(await page.locator(".col-text")).toHaveText(response.orderID); //check if the product name is visible on the order summary page
    console.log(`final order id '${response.orderID}' is visible on the order summary page`); //log the message



    



});