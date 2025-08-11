class OrderHistoryPage{

    constructor(page){
        this.page = page; //assigning the page object to the page property of the class
        this.yourOrderText =  page.locator("text=Your Orders"); //locator for "Your Orders" text
        this.orderHistoryItems = page.locator(".ng-star-inserted"); //locator for order history items
        this.orderId = page.locator(".ng-star-inserted .ng-star-inserted"); //locator for order ID in order history
        this.orderTable = page.locator("tbody"); //locator for the order table
        this.orderRows = page.locator("tbody tr"); //locator for the order rows
       // this.orderColumns = page.locator("th"); //locator for the order columns
       // this.orderIdButton = page.locator("button"); //locator for the order ID button

    }

    async waitForOrderHistoryPageToLoad() {
        await this.yourOrderText.waitFor(); //wait for the "Your Orders" text to be visible
        await this.orderTable.waitFor(); //wait for the order table to be visible
    }

    async clickOnOrderIdButton(finalOrderId){
        const rows =  await this.orderRows; //get the rows of the orders
        const countrows = await rows.count(); //get the count of the orders
            console.log(`number of rows of orders: ${countrows}`); //log the count of the orders

            for ( let i = 0 ; i < await rows.count(); i++) {
                const orderIdText = await rows.nth(i).locator("th").textContent(); //get the text content of the order id
                console.log(orderIdText); //log the order id text content
                if(orderIdText === finalOrderId) //if the order id text content is equal to the final order id
                {
                    console.log('Order is available in order history'); //log the message
                    await rows.nth(i).locator("button").first().click(); //click on the order id button
                    break; //break the loop after finding the order id
                }


            }
            }

}
module.exports = {OrderHistoryPage}; //exporting the OrderHistoryPage class
// This class is used to handle the order history page functionalities in the client application. It includes