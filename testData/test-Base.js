const base = require('@playwright/test');


exports.customTest = base.test.extend(
    {
    testDataForOrder: {
        username: "varhekarhemant2015@gmail.com",
        password: "Test@1234",
        productNameToAddToCart: "IPHONE"
    }
})