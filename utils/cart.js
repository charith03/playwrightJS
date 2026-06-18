class CartPage{
    constructor(page){
        this.page = page
        this.buttonCart = page.locator("[data-test='shopping-cart-link']")
        this.buttonContinueShopping = page.locator("#continue-shopping")
        this.prodnames = page.locator('.inventory_item_name')
        //this.buttonContinueShopping = page.getByRole('button', {name:'continue-shopping'})
        this.buttonRemove = page.getByRole('button', {hasText: /Remove/i})
        this.buttonCheckout = page.locator("[data-test='checkout']")
    }
    async goToCart(){
        await this.buttonCart.click()
    }
    async continueShopping(){
        await this.buttonContinueShopping.click()
    }
    /*async removeProduct(productName){
        const product = this.page.locator('.cart_item').filter({hasText: productName})
        await this.page.locator('.btn_inventory').click();
        console.log("Removed:", productName);
    }*/
    /*async getCartItems(){ 
        const items = this.page.locator('.cart_item')
        const count = await items.count()
        let cartProducts = []
        for(let i = 0; i < count; i++){
            const item = items.nth(i)
            const name = await item.locator('.inventory_item_name').innerText()
            const price = await item.locator('.inventory_item_price').innerText()
            cartProducts.push({ name, price })
        }
        console.log("Cart Items:", cartProducts)
        return cartProducts
    }*/
    async removeProduct(index){
    const items = this.page.locator('.cart_item')
    const count = await items.count()
    if(index < 0 || index >= count){
        throw new Error(`Invalid index: ${index}`)
    }
    const item = items.nth(index)
    const name = await item.locator('.inventory_item_name').innerText()
    await item.getByRole('button', { name: 'Remove' }).click()
    console.log(`Removed [${index}]: ${name}`)
    }
    async goToCheckOut(){
        await this.buttonCheckout.click()
    }
}
module.exports = {CartPage}