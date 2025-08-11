const {LoginPage} = require('./loginPage');
const {DashBoardPage} = require('./dashBoardPage');
const {CheckOutPage} = require('./CheckOutPage'); //importing the checkout page object
const{PaymentBillingPage} =require('./paymentBillingPage');//importing the payment billing page object
const {OrderConfirmationPage} = require('./orderConfirmationPage'); //importing the order confirmation page object
const {OrderHistoryPage} = require('./ordersHistoryPage') //importing the order history page object
const {OrderSummaryPage} = require('./orderSummaryPage'); //importing the order summary page object

class POManager{
    constructor(page){
        this.page = page;//assigning the page object to the page property of the class
        this.loginPage = new LoginPage(this.page);//login page object
        this.dashboardPage = new DashBoardPage(this.page);//dashboard page object
        this.checkoutPage = new CheckOutPage(this.page); //checkout page object
        this.PaymentBillingPage = new PaymentBillingPage(this.page); //payment billing page object
        this.orderConfirmationPage = new OrderConfirmationPage(this.page); //order confirmation page object
        this.orderHistoryPage = new OrderHistoryPage(this.page); //order history page object
        this.orderSummaryPage = new OrderSummaryPage(this.page); //order summary page object
    }

    /**
     * 
     * @returns {LoginPage} - returns the login page object
     * @returns {DashBoardPage} - returns the dashboard page object
     * @returns {CheckOutPage} - returns the checkout page object
     * @returns {PaymentBillingPage} - returns the payment billing page object
     * @returns {OrderConfirmationPage} - returns the order confirmation page object
     * @returns {OrderHistoryPage} - returns the order history page object
     * @returns {OrderSummaryPage} - returns the order summary page object
     */
    getLoginPage(){
        return this.loginPage;
   }

    getDashboardPage(){
        return this.dashboardPage;
   }

    getCheckoutPage(){
        return this.checkoutPage;
   }

    getPaymentBillingPage(){
        return this.PaymentBillingPage;
   }
    getOrderConfirmationPage(){
        return this.orderConfirmationPage;
   }
    getOrderHistoryPage(){
        return this.orderHistoryPage;
   }
   getOrderSummaryPage(){
        return this.orderSummaryPage;
   }


}

module.exports = {POManager}; //exporting the LoginPage class