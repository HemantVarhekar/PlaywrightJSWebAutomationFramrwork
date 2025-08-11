const { expect } = require('@playwright/test');

class OrderSummaryPage {
    constructor(page) {
        this.page = page; //assigning the page object to the page property of the class
        this.orderId = page.locator(".col-text"); //locator for order ID on the order summary page
        this.orderSummaryText = page.locator("text= order summary "); //locator for order summary text
    }

    async waitForOrderSummaryPageToLoad() {
        this.page.waitForLoadState('networkidle'); //wait for the page to load completely
        await this.orderSummaryText.waitFor(); //wait for the order summary text to be visible
     //   await this.orderId.waitFor(); //wait for the order ID to be visible
    }

    async verifyOrderSummaryText(finalOrderId) {


         expect(await this.orderId).toHaveText(finalOrderId); //check if the product name is visible on the order summary page
            console.log(`final order id '${finalOrderId}' is visible on the order summary page`); //log the message
    }


}
module.exports = { OrderSummaryPage }; //exporting the OrderSummaryPage class
// // This class is used to handle the order summary page functionalities in the client application. It