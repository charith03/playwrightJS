class LoginPage{
    constructor(page){
        this.page = page;
        this.usernameInput = page.getByPlaceholder("username");
        this.passwordInput = page.getByPlaceholder("Password");
        this.loginButton = page.locator('#login-button')
        //this.loginButton =  page.getByRole('button', {name:"login-button"})
    }
    async login(usermame, password){
        await this.usernameInput.fill(usermame);
        await this.passwordInput.fill(password);
        await this.loginButton.click()
    }
}
module.exports = {LoginPage};