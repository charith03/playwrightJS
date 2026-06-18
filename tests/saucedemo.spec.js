import {test, expect} from "@playwright/test"
const {LoginPage} = require("../utils/login")
const {InventoryPage} = require("../utils/inventory")
const {CheckoutPage} = require ("../utils/checkout")
const {CartPage} = require ("../utils/cart")
test.beforeEach(async({page})=>{
    const loginPage = new LoginPage(page);
    await page.goto('https://www.saucedemo.com/');
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible()

});

test('add to cart', async({page})=>{
    const inventorypage = new InventoryPage(page)
    const checkoutpage = new CheckoutPage(page)
    const cartpage = new CartPage(page)
    await inventorypage.getProducts()
    //await inventorypage.getProductPrices()
    await expect(page).toHaveURL(/inventory/) //assertion
    const addedItems = await inventorypage.addProduct(3)
    const expectedCount = await inventorypage.cartCount()
    console.log("actual count:", expectedCount)
    await cartpage.goToCart()
    //const cartItems = await cartpage.getCartItems()
    await expect(page).toHaveURL(/cart/) //assertion
    const cartbadge = await inventorypage.cartCount()
    await expect(cartbadge).toBe(expectedCount) //assertion
    //await cartpage.continueShopping()
    //await inventorypage.addProduct(4)
    //await cartpage.goToCart()
    await cartpage.removeProduct(2)
    const updatedCount = await inventorypage.cartCount()
    await expect(updatedCount).toBe(expectedCount - 1) //assertion
    console.log('after removing count:', updatedCount)
    await expect(page).toHaveURL(/cart/) //assertion
    await cartpage.goToCheckOut()
    //await checkoutpage.checkItems(cartItems)
    await expect(page.getByText('Checkout: Your Information')).toBeVisible //assertion
    await checkoutpage.checkoutpagedetails("ram", "charan", "520081")
    await checkoutpage.clickToContinue()
    await expect(page.getByText('Checkout: Overview')).toBeVisible //assertion
    await checkoutpage.clickToFinish()
    await expect(page.getByText('Thank you for your order!')).toBeVisible //assertion
    await checkoutpage.logout()
    await expect(page).toHaveURL('https://www.saucedemo.com/') //assertion
})

