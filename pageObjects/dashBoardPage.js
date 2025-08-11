class DashBoardPage {

    constructor(page){
        this.page = page; //assigning the page object to the page property of the class
        this.products = page.locator(".card-body"); //locator for products
        this.cart = page.locator("[routerlink*='/cart']"); //locator for cart button
        this.productsText = page.locator(".card-body b"); //locator for product text

    }
    /**
     * This method will return the count of products
     * @returns {Promise<number>} - count of products
     */

    async searchpProductAndAddToCart(productNameToAddToCard) {
        await this.products.first().waitFor();
         const allTitles = await this.productsText.allTextContents(); //get all the text content of the titles
            console.log(allTitles); //get all the text content of the titles
            //to get the countp of products
            const count = await this.products.count(); //get the count of the products
            console.log(count); //get the count of the products
            //* Loop through the products and click on the add to cart button for the product that contains 'IPHONE' in its name
            for (let i = 0; i <count; ++i ){
                const productName = await this.products.nth(i).locator("b").textContent(); //get the text content of the title
                console.log(productName); //get the text content of the title
                if(productName.includes(productNameToAddToCard)){ //if the product name includes IPhone
                    await this.products.nth(i).locator("text= Add To Cart").click();//click on the add to cart button
                    console.log(+productNameToAddToCard+' is added to cart'); //log the message
                    break; //break the loop after adding the product to cart
        
                }
            }
    }

    async navigateToCartPage(){
            await this.cart.click(); //click on the cart button
    }


}

module.exports = {DashBoardPage}; //exporting the LoginPage class