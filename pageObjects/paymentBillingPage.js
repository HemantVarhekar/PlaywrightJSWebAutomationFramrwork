const { expect } = require('@playwright/test');
class PaymentBillingPage {
    /**
     * 
     * @param {*} page 
     */
    constructor(page){
        this.page = page; //assigning the page object to the page property of the class
        this.selectCountryName = page.locator("[placeholder*='Country']"); //locator for country field
        this.options = page.locator(".ta-results"); //locator for the options
        this.verifyEmail = page.locator(".mt-5 [type='text']"); //locator for the email field
        this.placeOrderButton = page.locator(".action__submit"); //locator for the place order button

    }
    /**
     * THIS METHOD IS USED TO SELECT THE COUNTRY FROM THE DROPDOWN
     * @param {*} countryName 
     */

    async selectCountry(countryName){
       await this.page.waitForTimeout(2000); //wait for 2 seconds to ensure the page is loaded
        await this.selectCountryName.pressSequentially(countryName); //wait for the country field to load
        const options = this.options; //locator for the options
        await options.waitFor(); //wait for the options to load

        //to get the count of options and click on desired option
        const optionsCount = await options.locator("button").count(); //click on the first option
        //for loop to click on the desired option
        for(let i = 0;i < optionsCount; i++)
        {
            const dropdownText = await options.locator("button").nth(i).textContent(); //get the text content of the button
            if(dropdownText===' India')
            {
                await options.locator("button").nth(i).click(); //click on the button
                console.log('India is selected'); //log the message
                break; //break the loop after clicking the button
            }       
        }
    }

    /**
     * THIS METHOD IS USED TO VERIFY THE EMAIL DISPLAYED ON THE PAGE
     * @param {*} email 
     */
    async verifyEmaildisplayed(email){
        const emailId = await this.verifyEmail; //locator for the email field
        expect(emailId.first()).toHaveText(email); //check if the email is displayed
    }

    /**
     * THIS METHOD IS USED TO CLICK ON THE PLACE ORDER BUTTON
     */
    async clickPlaceOrderButton(){
        await this.placeOrderButton.click(); //click on the place order button
    }

}

module.exports = {PaymentBillingPage}; //exporting the PaymentBillingPage class
// This class is used to handle the payment and billing page functionalities in the client application. It