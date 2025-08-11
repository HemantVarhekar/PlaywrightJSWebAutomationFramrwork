const {test, expect} = require('@playwright/test');

const{customTest} = require('../testData/test-Base'); //importing the test data by crating new fixture in test-Base.js

const { log } = require('console');
const {POManager} = require('../pageObjects/POManager'); //importing the POManager class
//const {LoginPage} = require('../pageObjects/loginPage'); //importing the LoginPage

//JSON to String to JS obect conversion
//const dataSet = JSON.parse(JSON.stringify(require("../testData/placeOrderTestData.json")));
const dataSet = JSON.parse(JSON.stringify(require("../testData/placeOrderTestData.json")));

for (let data of dataSet) { //looping through the data set
test(`@end to end Ecomm PO, External Data, Multiple data - ${data.productNameToAddToCart}`, async ({page})=>{

   const poManager = new POManager(page); //creating a new instance of the POManager class
   
   // const context = await browser.newContext();
    // const email = "varhekarhemant2015@gmail.com"
    // const password = "Test@1234";
    // const productNameToAddToCard = 'IPHONE'; //product name to add to cart

    //creating the loginpage object
    const loginPage = poManager.getLoginPage(); //importing the login page object
    const dashboardPage = poManager.getDashboardPage(); //importing the dashboard page object
    const checkoutPage = poManager.getCheckoutPage(); //importing the checkout page object
    const paymentBillingPage = poManager.getPaymentBillingPage(); //importing the payment billing page object
    const orderConfirmationPage = poManager.getOrderConfirmationPage(); //importing the order confirmation page object
    const orderHistoryPage = poManager.getOrderHistoryPage(); //importing the order history page object
    const orderSummaryPage = poManager.getOrderSummaryPage(); //importing the order summary page object

    await loginPage.goTo(); //navigate to the client app page
   
    await expect(page).toHaveTitle(/Shop/);
   // await loginPage.validLogin(email, password); //call the validLogin method to login to the application
    await loginPage.validLogin(data.username, data.password); //call the validLogin method to login to the application
   
    await dashboardPage.searchpProductAndAddToCart(data.productNameToAddToCart); //call the searchProduct method to search for the product
    await dashboardPage.navigateToCartPage(); //call the navigateToCartPage method to navigate to the cart page
    //checkoutpage

    await checkoutPage.checkoutProduct(data.productNameToAddToCart); //call the checkoutProduct method to checkout the product
   
    //payment and billing page
    await paymentBillingPage.selectCountry("ind"); //call the selectCountry method to select the country
    await paymentBillingPage.verifyEmaildisplayed(data.username); //call the verifyEmaildisplayed method
    await paymentBillingPage.clickPlaceOrderButton(); //call the clickPlaceOrderButton method to click on the place order button

    //order confirmation page
    orderConfirmationPage.verifyOrderConformationMessage("Thankyou for the order."); //verify the order confirmation message
    const finalOrderId = await orderConfirmationPage.getOrderId(); //get the order id and click on the my

    //order history page

    orderHistoryPage.waitForOrderHistoryPageToLoad(); //wait for the order history page to load
    await orderHistoryPage.clickOnOrderIdButton(finalOrderId); //click on the orderID button to view the order details

    //order Summary page

    orderSummaryPage.waitForOrderSummaryPageToLoad(); //wait for the order summary page to load
    await orderSummaryPage.verifyOrderSummaryText(finalOrderId); //verify the order summary text

});
}



customTest("@passing property as a custom property in testBase.js", async ({page,testDataForOrder})=>{

   const poManager = new POManager(page); //creating a new instance of the POManager class
   
   // const context = await browser.newContext();
    // const email = "varhekarhemant2015@gmail.com"
    // const password = "Test@1234";
    // const productNameToAddToCard = 'IPHONE'; //product name to add to cart

    //creating the loginpage object
    const loginPage = poManager.getLoginPage(); //importing the login page object
    const dashboardPage = poManager.getDashboardPage(); //importing the dashboard page object
    const checkoutPage = poManager.getCheckoutPage(); //importing the checkout page object
    const paymentBillingPage = poManager.getPaymentBillingPage(); //importing the payment billing page object
    const orderConfirmationPage = poManager.getOrderConfirmationPage(); //importing the order confirmation page object
    const orderHistoryPage = poManager.getOrderHistoryPage(); //importing the order history page object
    const orderSummaryPage = poManager.getOrderSummaryPage(); //importing the order summary page object

    await loginPage.goTo(); //navigate to the client app page
   
    await expect(page).toHaveTitle(/Shop/);
   // await loginPage.validLogin(email, password); //call the validLogin method to login to the application
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password); //call the validLogin method to login to the application
   
    await dashboardPage.searchpProductAndAddToCart(testDataForOrder.productNameToAddToCart); //call the searchProduct method to search for the product
    await dashboardPage.navigateToCartPage(); //call the navigateToCartPage method to navigate to the cart page
    //checkoutpage

    await checkoutPage.checkoutProduct(testDataForOrder.productNameToAddToCart); //call the checkoutProduct method to checkout the product
   
    //payment and billing page
    await paymentBillingPage.selectCountry("ind"); //call the selectCountry method to select the country
    await paymentBillingPage.verifyEmaildisplayed(testDataForOrder.username); //call the verifyEmaildisplayed method
    await paymentBillingPage.clickPlaceOrderButton(); //call the clickPlaceOrderButton method to click on the place order button

    //order confirmation page
    orderConfirmationPage.verifyOrderConformationMessage("Thankyou for the order."); //verify the order confirmation message
    const finalOrderId = await orderConfirmationPage.getOrderId(); //get the order id and click on the my

    //order history page

    orderHistoryPage.waitForOrderHistoryPageToLoad(); //wait for the order history page to load
    await orderHistoryPage.clickOnOrderIdButton(finalOrderId); //click on the orderID button to view the order details

    //order Summary page

    orderSummaryPage.waitForOrderSummaryPageToLoad(); //wait for the order summary page to load
    await orderSummaryPage.verifyOrderSummaryText(finalOrderId); //verify the order summary text

});



