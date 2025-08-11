const { test, expect, request } = require('@playwright/test');

test('@security test request intercept', async ({page}) => {

    //login and launch the browser code:

    const email = "varhekarhemant2015@gmail.com"

    // Create a new page within the browser context
   
    await page.goto('https://rahulshettyacademy.com/client/');
    await expect(page).toHaveTitle(/Shop/);
    //locator constants
    const username = page.locator('#userEmail')
    const password = page.locator("[type='password']");
    const signInBtn = page.locator(".btn-block");
    const products = page.locator(".card-body");
    const cart = page.locator(".btn-custom");
    const deleteCartBtn = page.locator(".btn-danger");
    const productNameToAddToCard = 'IPHONE';
    const cartButton = page.locator("[routerlink*='/cart']");
    const itemNameOnCheckout = page.locator(`h3:has-text("${productNameToAddToCard}")`);
    const checkoutPageItemsVisible = page.locator(" li .infoWrap");
    const checkoutButon = page.locator("text=Checkout");




    await username.fill(email);
    await password.fill('Test@1234');
    await signInBtn.click(); //click on the sign in button

    //  console.log(await cardTitles.first().textContent()); //click on the first card title
    // console.log(await cardTitles.nth(0).textContent()); //click on the first card title
    // await page.waitForLoadState('networkidle'); //wait for the page to load
    //Another approach to wait for page to load is wait for method using first methood if there are more than one element in the locator
    await products.first().waitFor();

    
    //// interceting the view order and inseting fake order id in the request
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",   //route to intercept that there will be a view call once the user clicked on view order button
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=7849043881b20695306f7ef2" }) //continue with modify request URI
    )

    await page.locator("[routerlink*='/myorders']").last().click(); //click on the my orders button
    await page.locator("button:has-text('view')").first().click(); //click on the view button
    await expect(page.locator("p").last()).toContainText("not authorize") //pause the execution to see the response in the network tab

});