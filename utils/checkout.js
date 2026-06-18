class CheckoutPage{
    constructor(page){
        this.page = page
        this.firstnameInput = page.getByPlaceholder("First Name")
        this.lastnameInput = page.getByPlaceholder("Last Name")
        this.zipcode = page.getByPlaceholder("Zip/Postal Code")
        this.continue = page.getByRole('button', {name:'Continue'})
        this.finalCheckOutProd = page.locator('.cart_item_label')
        this.finish = page.getByRole('button', {name:'Finish'})
        this.buttonMenu = page.locator('#react-burger-menu-btn')
        this.logoutOption = page.locator("[data-test='logout-sidebar-link']")


    }
    async checkoutpagedetails(firstName, lastName, zipCode){
        await this.firstnameInput.fill(firstName)
        await this.lastnameInput.fill(lastName)
        await this.zipcode.fill(zipCode)
    }
    async clickToContinue(){
        await this.continue.click()
    }
async getCheckoutItems(){
    const items = this.page.locator('.cart_item_label')
    const count = await items.count()
    let checkoutProducts = []
    for(let i = 0; i < count; i++){
        const item = items.nth(i)
        const name = await item.locator('.inventory_item_name').innerText()
        const price = await item.locator('.inventory_item_price').innerText()
        checkoutProducts.push({ name, price })
    }
    console.log("Checkout Items:", checkoutProducts)
    return checkoutProducts
    }
    async checkItems(cartItems){
    const checkoutItems = await this.getCheckoutItems()
    await expect(checkoutItems.length).toBe(cartItems.length)
    for(const item of cartItems){
        await expect(checkoutItems).toContainEqual(item)
    }
    console.log("Cart and Checkout items match")
    }
    async clickToFinish(){
        await this.finish.click()

    }
    async logout(){
        await this.buttonMenu.click()
        await this.logoutOption.click()
    }
}
module.exports = {CheckoutPage}