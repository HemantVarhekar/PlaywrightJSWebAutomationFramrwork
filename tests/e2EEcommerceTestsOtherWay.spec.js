const {test, expect} = require('@playwright/test');




test('@frewright test by gate by locator ', async ({browser})=>{

    //launch the browser
    // Create a new browser context with a specific viewport size
    const context = await browser.newContext();
    const email = "varhekarhemant2015@gmail.com"

    // Create a new page within the browser context
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    await expect(page).toHaveTitle(/Shop/);
    //locator constants
    const username = page.getByPlaceholder('email@example.com'); //using getByPlaceholder to get the element by placeholder text
    const password = page.getByPlaceholder("enter your passsword"); //using getByPlaceholder to get the element by placeholder text
    const signInBtn = page.getByRole("button", {id : 'login'}); //using getByRole to get the element by role attribute and id
    const products = page.locator(".card-body");
    const cart = page.locator(".btn-custom");
    const deleteCartBtn = page.locator(".btn-danger");
    const productNameToAddToCard = 'IPHONE 13 PRO';
    const cartButton = page.locator("[routerlink*='/cart']");
    const itemNameOnCheckout = page.getByText(productNameToAddToCard); //using getByText to get the element by text content
    const checkoutPageItemsVisible = page.locator(" li .infoWrap");
    const checkoutButon = page.getByRole("button", {name: 'Checkout'}); //using getByRole to get the element by role attribute and name


  

    await username.fill(email)
    await password.fill('Test@1234')
    await signInBtn.click(); //click on the sign in button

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


    //Home page add to cart functionality
   const allTitles = await products.allTextContents(); //get all the text content of the titles
    console.log(allTitles); //get all the text content of the titles
    //to get the countp of products
    await products.filter({hasText: productNameToAddToCard}).getByText(" Add To Cart").click(); //click on the add to cart button for the product that contains 'ZARA COAT 3' in its name
    await page.waitForTimeout(2000); //wait for 2 seconds
    await page.getByRole("listitem").getByText("  Cart  ").click(); //click on the cart button

    //checkoutpage
    await checkoutPageItemsVisible.waitFor(); //wait for the checkout page to load
    const flagCheck = await itemNameOnCheckout.isVisible();
    expect(flagCheck).toBeTruthy(); //check if the item is visible on the checkout page
    console.log('item is visible on the checkout page'); //log the message
    await checkoutButon.click(); //click on the checkout button

    //shopping page
    //shooping information -- press sequentially is used to press the keys in sequence one after another
    await page.getByPlaceholder("Select Country").pressSequentially("ind"); //wait for the country field to load
    await page.getByRole('button', {name: 'India'}).nth(1).click();
   

    expect(await page.locator(".mt-5 [type='text']").first()).toHaveText(email);

    await page.getByText("PLACE ORDER").click(); //click on the submit button

    //order confirmation page
    expect(await page.getByText(" Thankyou for the order. ")).toBeVisible(); //check if the order confirmation page is visible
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




