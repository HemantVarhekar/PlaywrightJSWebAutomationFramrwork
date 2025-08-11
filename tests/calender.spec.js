const {test, expect} = require('@playwright/test');

test('@Calender test', async ({page})=>{

    const monthNumber = 6; //June
    const year = 2026; //Year to navigate to
    const Date = 15; //Date to select

    const expectedList =[monthNumber, Date, year]; //Expected list to verify the selected date


    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.locator('.react-date-picker__inputGroup__day').click(); // Click on the date input field to open the calendar
    await page.locator('.react-calendar__navigation__label').click(); // Click on the navigation label to open the calendar navigation bar for motnths
    await page.locator('.react-calendar__navigation__label').click(); // Click on the navigation label to open the calendar navigation bar for years
    await page.getByText(year).click(); // Select the year by its number
    await page.locator('.react-calendar__year-view__months__month').nth(Number(monthNumber) - 1).click(); // Select the month by its index (0-based) numnber is js function to convert string to numbers
    await page.locator("//abbr[text()='"+Date+"']").click(); // Select the date by its text content

    //assetions to verify the selected date
    const inputs = page.locator('.react-date-picker__inputGroup input'); // Get the count of input fields in the date picker

    for (let i = 0; i < await inputs.length; i++) {
            const value = await inputs[i].getAttribute('value'); // Get the value of each input field
            expect(value).toEqual(expectedList[i].toString()); // Assert that the value matches the expected value
            console.log(`Input ${i + 1}: ${value}`); // Log the value of each input field

            
    }


});
