class CheckOutPage {
    constructor(page){
        this.page = page; //assigning the page object to the page property of the class
        this.checkoutPageItemsVisible = page.locator(" li .infoWrap");
       // this.itemNameOnCheckout = page.locator(`h3:has-text("${productNameToAddToCard}")`);
        this.checkoutButon = page.locator("text=Checkout");

    }

    async checkoutProduct(productNameToAddToCard){
        await this.checkoutPageItemsVisible.waitFor(); //wait for the checkout page to load
            const flagCheck = await this.getProductNameOnCheckout(productNameToAddToCard).isVisible(); //get the text content of the product name on checkout page
            if(flagCheck){
                console.log(`Product ${productNameToAddToCard} is present on checkout page`);
                await this.clickCheckoutButton(); //click on the checkout button
            } else {
                console.log(`Product ${productNameToAddToCard} is not present on checkout page`);
            }
    }


    getProductNameOnCheckout(productNameToAddToCard){
        return  this.page.locator(`h3:has-text("${productNameToAddToCard}")`);
    }

    clickCheckoutButton(){
         this.checkoutButon.click(); //click on the checkout button

    }

}
module.exports = {CheckOutPage}; //exporting the CheckoutPage class2