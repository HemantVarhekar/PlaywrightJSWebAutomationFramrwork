
const {test, expect} = require('@playwright/test');

//global variables
let webContext; //to store the browser context

test.beforeAll(async({browser}) =>{
    console.log('This will run once before all tests');

   const context = await browser.newContext();
   const page = await context.newPage();
    //testdata here
    const email = "varhekarhemant2015@gmail.com"
    //locator here
    const username = page.locator('#userEmail')
    const password = page.locator("[type='password']");
    const signInBtn = page.locator(".btn-block");

    //code here
     // Create a new page within the browser context
    
    await page.goto('https://rahulshettyacademy.com/client/');
    await expect(page).toHaveTitle(/Shop/);
    await username.fill(email)
    await password.fill('Test@1234')
    await signInBtn.click(); //click on the sign in button
    await page.waitForLoadState('networkidle'); //wait for the page to load
    await context.storageState({path: 'state.json'}); //save the storage state to a file
    console.log('Storage state saved to state.json'); //log the message
    
    webContext = await browser.newContext({ storageState: 'state.json' }); //create a new context with the storage state
    console.log('New context created with storage state'); //log the message



})


test('@API client App login', async ()=>{

    //testData here
    const email = "varhekarhemant2015@gmail.com"
   
    
    // Create a new page within the browser context
   const page = await webContext.newPage();
   await page.goto('https://rahulshettyacademy.com/client/');
    //locator constants

    const products = page.locator(".card-body");
    const cart = page.locator(".btn-custom");
    const deleteCartBtn = page.locator(".btn-danger");
    const productNameToAddToCard = 'IPHONE';
    const cartButton = page.locator("[routerlink*='/cart']");
    const itemNameOnCheckout = page.locator(`h3:has-text("${productNameToAddToCard}")`);
    const checkoutPageItemsVisible = page.locator(" li .infoWrap");
    const checkoutButon = page.locator("text=Checkout");


  

    

  //  console.log(await cardTitles.first().textContent()); //click on the first card title
   // console.log(await cardTitles.nth(0).textContent()); //click on the first card title
   // await page.waitForLoadState('networkidle'); //wait for the page to load
    //Another approach to wait for page to load is wait for method using first methood if there are more than one element in the locator
    await products.first().waitFor();


    const cartCountText = await cart.locator("label").textContent(); // Get the text content of the cart label
    console.log(`Cart Label Text: ${cartCountText}`); // Log the cart count text

    // Convert the text to a number safely
    const cartCount = parseInt(cartCountText, 10) || 0; 

    console.log(`Cart Count: ${cartCount}`);


    //if the cart count is greater than or equal to 1    
    if(cartCount >= 1)
        {
           console.log('cart is not empty need to clear it first'); //log the message
           await page.pause(); //pause the page to see the result
           await cart.locator("label").click(); //click on the cart button
           await deleteCartBtn.first().waitFor(); //wait for the delete button to be visible
           const deleteBtnCount = await deleteCartBtn.count(); //get the count of the delete buttons
           await page.pause();
           console.log(deleteBtnCount); //log the count of the delete buttons
            if(deleteBtnCount > 0){ //if the delete button count is greater than 0
                for(let i = 0; i < deleteBtnCount; i++)
                   { //loop through the delete buttons
                   await deleteCartBtn.nth(i).click(); 
                   //click on the delete button
                   await page.waitForTimeout(2000); //wait for 2 seconds
                 
                    }
                     console.log('deleted item from cart');
   
            } 
            } //if the delete button count is greater than 0}
       
            else{
               console.log('cart is empty'); //log the message
        }

   
    const allTitles = await products.allTextContents(); //get all the text content of the titles
    console.log(allTitles); //get all the text content of the titles
    //to get the countp of products
    const count = await products.count(); //get the count of the products
    console.log(count); //get the count of the products
    //* Loop through the products and click on the add to cart button for the product that contains 'IPHONE' in its name
    for (let i = 0; i <count; i ++){
        const productName = await products.nth(i).locator("b").textContent(); //get the text content of the title
        console.log(productName); //get the text content of the title
        if(productName.includes(productNameToAddToCard)){ //if the product name includes IPhone
            await products.nth(i).locator("text= Add To Cart").click();//click on the add to cart button
            console.log(+productNameToAddToCard+' is added to cart'); //log the message
            break; //break the loop after adding the product to cart

        }
    }

    await page.waitForTimeout(2000); //wait for 2 seconds


    await cartButton.click(); //click on the cart button

    //checkoutpage
    await checkoutPageItemsVisible.waitFor(); //wait for the checkout page to load
    const flagCheck = await itemNameOnCheckout.isVisible();
    expect(flagCheck).toBeTruthy(); //check if the item is visible on the checkout page
    console.log('item is visible on the checkout page'); //log the message
    await checkoutButon.click(); //click on the checkout button

    //shopping page
    //shooping information -- press sequentially is used to press the keys in sequence one after another
    await page.locator("[placeholder*='Country']").pressSequentially("ind"); //wait for the country field to load
    const options = page.locator(".ta-results"); //locator for the options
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

    expect(await page.locator(".mt-5 [type='text']").first()).toHaveText(email);

    await page.locator(".action__submit").click(); //click on the submit button

    //order confirmation page
    expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. "); //check if the order confirmation page is displayed
    const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").first().textContent(); //get the order id
    console.log(orderId); //log the order id

    // Process the orderId to remove any unwanted characters from ordetr id 
    //and checking wthether order isis available in order history or not
    const finalOrderId = orderId.split("|").join('').trim(); //split the order id to get the actual order id
    console.log(finalOrderId); //log the final order id
    await page.locator("[routerlink*='/myorders']").last().click(); //click on the my orders button

    //order history page
    await page.locator("text=Your Orders").waitFor(); //wait for the order history page to load
    await page.locator("tbody").waitFor(); //wait for the table body to load
    const rows =  await page.locator("tbody tr"); //get the rows of the orders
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

    //order Summary page
    await page.locator("text= order summary ").waitFor();
    expect(await page.locator(".col-text")).toHaveText(finalOrderId); //check if the product name is visible on the order summary page
    console.log(`final order id '${finalOrderId}' is visible on the order summary page`); //log the message



    



});

