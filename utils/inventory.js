const { expect } = require("@playwright/test");

class InventoryPage{
    constructor(page){
        this.page = page;
        this.productList = page.locator('.inventory_item')
        this.prodName = page.locator(".inventory_item_name ")
        this.priceList = page.locator('.inventory_item_price')
        this.buttonAddtoCart = page.getByRole('button', {hasText: /Add to cart/i})
        this.filter = page.locator('.product_sort_container')
        this.cartBadgeCount = page.locator("[data-test='shopping-cart-badge']")
    }
async getProducts() {
    let items = []
    const count = await this.productList.count()
    for(let i = 0; i < count; i++){
        const item = this.productList.nth(i)
        const name = await item.locator('.inventory_item_name').innerText()
        const price = await item.locator('.inventory_item_price').innerText()
        items.push({
            name: name,
            price: price
        })
        console.log(`Item ${name} : cost ${price}`)
    }
    console.log('total items:' + count)
    return items
    }
    /*async getProductPrices(){
        let prices = []
        const count = await this.priceList.count()
        for(let i=0; i<count; i++){
            const price = await this.priceList.nth(i).innerText()
            prices.push(price)
        }
        console.log(prices)
        return prices
    }*/
    async addProduct(count){
    console.log('items added to cart')
    const totalProducts = await this.productList.count()
    await expect(count).toBeGreaterThan(0)
    await expect(count).toBeLessThanOrEqual(totalProducts)
    for(let i = 0; i < count; i++){
        const item = this.productList.nth(i)
        const name = await item.locator('.inventory_item_name').innerText()
        const cost = await item.locator('.inventory_item_price').innerText()
        await item.locator('.btn_inventory').click()
        console.log(`added ${name} : cost ${cost}`)
    }
    }
    async cartCount(){
    if(await this.cartBadgeCount.isVisible()){
        const count = await this.cartBadgeCount.innerText()
        return parseInt(count)
    }
    return 0
    }
}
module.exports = {InventoryPage}
