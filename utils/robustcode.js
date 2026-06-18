class AddToCart {
    constructor(page) {
        this.page = page;
    }
    async productSelection() {
        let products = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light'
        ];

        let prices = {};
        for (const product of products) {
            await this.page.locator('.inventory_item').filter({ hasText: product }).locator('.btn_inventory').click();
            const priceText = await this.page.locator('.inventory_item').filter({ hasText: product }).locator('.inventory_item_price').textContent();
            prices[product] = parseFloat(priceText.replace('$', ''));
        }
        console.log("Item Prices:", prices);
        return prices;
    }
}
module.exports = { AddToCart };*/