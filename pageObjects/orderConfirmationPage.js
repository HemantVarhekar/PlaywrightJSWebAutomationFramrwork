const { expect } = require("@playwright/test");

class OrderConfirmationPage {
    constructor(page) {
        this.page = page; //assigning the page object to the page property of the class
        this.orderConfirmationMessage = page.locator(".hero-primary"); //locator for order confirmation message
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted"); //locator for order ID
        this.MyOrdersButton = page.locator("[routerlink*='/myorders']"); //locator for my orders button

    }
    /**
     * This method retrieves the order confirmation message from the page.
     * It waits for the message to be visible and then returns its text content.
     * @returns {Promise<string>} - The order confirmation message text.
     */
    async getOrderConfirmationMessage() {
        await this.orderConfirmationMessage.waitFor(); //wait for the order confirmation message to be visible
        return await this.orderConfirmationMessage.textContent(); //return the text content of the order confirmation message
    }
    /**
     * This method verifies if the order confirmation message matches the expected message.
     * It retrieves the actual message and compares it with the expected message.
     * If they match, it logs a success message; otherwise, it throws an error.
     * @param {string} expectedMessage - The expected order confirmation message.
     */

    async verifyOrderConformationMessage(expectedMessage) {
        const actualMessage = await this.getOrderConfirmationMessage(); //get the actual order confirmation message
            if (actualMessage.includes(expectedMessage)) { //check if the actual message includes the expected message
                    console.log(`Order confirmation message is correct: ${actualMessage}`); //log the message
                } else {
                    throw new Error(`Order confirmation message is incorrect. Expected: ${expectedMessage}, Actual: ${actualMessage}`); //throw an error if the message is incorrect
            }
        }

    /**
     * This method retrieves the order ID from the page.
     * It waits for the order ID to be visible, gets its text content,
     * processes it to remove unwanted characters, and logs the final order ID.
     * It also clicks on the "My Orders" button to navigate to the order history.
     */

    async getOrderId() {
        await this.orderId.waitFor(); //wait for the order ID to be visible
        const orderId= await this.orderId.first().textContent(); //get the order id
        console.log(orderId); //log the order id
        const finalOrderId = orderId.split("|").join('').trim(); //split the order id to get the actual order id
        console.log(finalOrderId); //log the final order id
        await this.MyOrdersButton.last().click(); //click on the my orders button
        return finalOrderId; //return the final order id
    }


}
module.exports = { OrderConfirmationPage }; //exporting the OrderConfirmationPage class
// This class is used to handle the order confirmation page functionalities in the client application. It includes