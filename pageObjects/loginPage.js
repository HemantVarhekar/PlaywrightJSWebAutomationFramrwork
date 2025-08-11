class LoginPage{
    constructor(page){
        this.page = page; //assigning the page object to the page property of the class
        this.signInButton = page.locator(".btn-block");
        this.username =  page.locator('#userEmail');
        this.password = page.locator("[type='password']");
    }


    async validLogin(username, password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInButton.click(); //click on the sign in button
    }

    async goTo(){

        await this.page.goto('https://rahulshettyacademy.com/client/'); //navigate to the client app page
    }
}
module.exports = {LoginPage}; //exporting the LoginPage class