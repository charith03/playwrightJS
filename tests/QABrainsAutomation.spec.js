import{test, expect} from "@playwright/test"

test("Complete Flow", async({page})=>{
    // // await page.goto("https://practice.qabrains.com/")
    // // await page.locator("#registration").click()
    // // await page.getByPlaceholder("eg. Jhon Doe").fill('sarath chandra')
    // // await page.locator("#country").selectOption('India')
    // // await page.locator("#account").selectOption('Engineer')
    // // await page.getByPlaceholder("eg. user@user.com").fill('sagarchandra@gmail.com')
    // // await page.locator("#password").fill('abc@123')
    // // await page.locator("#confirm_password").fill('abc@123')
    // // await page.getByRole('button', {name:'Signup'}).click()
    // // //await page.waitForTimeout(2000)
    // // //await page.locator('[data-slot="button"]').click()
    // // await expect(page).toHaveURL('https://practice.qabrains.com/registration?registered=true')
    // // await page.getByRole('button', {name:'Login'}).click()
    // // await page.getByPlaceholder("eg. user@user.com").fill('qa_testers@qabrains.com')
    // // await page.getByPlaceholder("*******").fill('Password123')
    // // await page.getByRole('button', {name:'Login'}).click()
    // // await expect(page).toHaveURL('https://practice.qabrains.com/?logged=true')
    // // await page.locator("#ecommerce-site").click()
    // // await page.locator(".text-blue-600").click()

    await page.goto('https://practice.qabrains.com/ecommerce/login');
    await page.getByPlaceholder("eg. user@user.com").fill('test@qabrains.com');
    await page.getByPlaceholder("*******").fill('Password123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForSelector(".text-lg.block.decoration-0.font-semibold.font-oswald.text-gray-900");
    const nameLocator = page.locator(".text-lg.block.decoration-0.font-semibold.font-oswald.text-gray-900");
    const priceLocator = page.locator(".text-lg.font-bold.text-black");
    const count = await nameLocator.count();
    console.log("Total products:", count);
    const prodDetails = []
    for (let i = 0; i < count; i++) {
        const name = await nameLocator.nth(i).innerText();
        const price = await priceLocator.nth(i).innerText();
        prodDetails.push({
            name: name,
            price: price
        })
    }
    console.log(prodDetails)
    //return prodDetails

    console.log("-------Items added to cart--------")
    const indexes = [3]
    const addtokart = page.getByRole('button', ({name: 'Add to cart'}))
    for(let i of indexes){
        const productName = await nameLocator.nth(i).innerText()
        const productPrice = await priceLocator.nth(i).innerText()
        await addtokart.nth(i).click()
        console.log(`add: ${productName}`)
    }
    //const kartButton = page.locator(".bg-qa-clr text-[13px]  flex items-center justify-center w-5 h-5 rounded-2xl absolute top-[-5px] right-[-10px] text-white").click()
    await page.goto('https://practice.qabrains.com/ecommerce/cart')
    await expect(page).toHaveURL('https://practice.qabrains.com/ecommerce/cart')

    await expect(page.locator('h3')).toHaveText('Your Cart')
    

    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: '+' }).click();
    //const tCount = page.locator(".font-bold.text-lg.font-oswald").nth(2).innerText()
    //console.log(tCount)
    await page.getByRole('button', { name: 'Checkout' }).click();
    
    await expect(page.locator('h3')).toHaveText('Checkout: Your Information')

    await page.getByPlaceholder("Ex. John").fill('charan');
  
    await page.getByRole("Ex. Doe").fill('sai');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Finish' }).click();
    
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.getByRole('button', { name: 'test@qabrains.com' }).click();
    await page.getByRole('button', { name: 'Log out' }).click();
    await page.getByRole('button', { name: 'Logout' }).click();

})