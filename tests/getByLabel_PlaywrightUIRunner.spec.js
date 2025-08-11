const {test, expect} = require('@playwright/test');

test('@Web -playwright special locator', async ({page})=>{


    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    //getByLabel is used to get the element by label text
    await page .getByLabel('Check me out if you Love IceCreams!').click(); //check the checkbox by label text
    await page.getByLabel('Employed').check(); //check the radio button by label text and check method
    await page.getByLabel('Gender').selectOption('Female'); //select the option by label text and selectOption method

    //getByPlaceholder is used to get the element by placeholder text
    await page.getByPlaceholder('Password').pressSequentially('password'); //fill the password field by placeholder text and pressSequentially method

    //getByRole is used to get the element by role attribute
    await page.getByRole("button", {name: 'Submit'}).click(); //click on the submit button by role attribute and name
    await page.getByText("Success! The Form has been submitted successfully!").isVisible(); //wait for the success message by text

    await page.getByRole("link", {name: 'Shop'}).click(); //click on the link by role attribute and name

    await page.locator("app-card").filter({hasText: 'Blackberry'}).getByRole("button",{hasText: 'Add'}).click(); //click on the add to cart button by filtering the card by text


});