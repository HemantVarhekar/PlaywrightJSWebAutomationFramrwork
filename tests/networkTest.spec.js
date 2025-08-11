const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils'); //import the APIUtils class from the utils folder
const loggingPayload = {userEmail:"varhekarhemant2015@gmail.com",userPassword:"Test@1234"};
const orderPayload = {orders :[{ country :"Cuba", productOrderedId:"67962a32e2b5443b1f37537a"}]}
const fakePayloadOrder ={data:[],message:"No Orders"};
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


test('@Web -end to end flow of ecommerce App', async ({page})=>{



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
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", //route to intercept the API call to get orders for customer
      async route =>{

          //intercept the API call to get orders for customer >> and rendering the broser response
                const response =  await page.request.fetch(route.request()) // this will fetch the request and return the response with root request URL
                let body = JSON.stringify(fakePayloadOrder); //assign the fake payload order to the body variable
                route.fulfill
                ({
                    response,
                    body,

                });
        
        } );

        
   
    await page.locator("[routerlink*='/myorders']").last().click(); //click on the my orders button
   
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"); //wait for the response of the API call to get orders for customer
    console.log(await page.locator(".mt-4").textContent()); //assert that the text content of the element with class mt-04 is No Orders
    await expect(page.locator(".mt-4")).toContainText("No Orders"); //assert that the text content of the element with class mt-04 is No Orders
    //order history page
    
   



    



});