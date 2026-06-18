import {test, expect} from "@playwright/test"

test('new tab', async({page, context})=>{
    await page.goto('https://demoqa.com/browser-windows')

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("#tabButton").click()
    ])
    
    await newPage.waitForLoadState()
    console.log('tab opened')
    await expect(newPage).toHaveURL('https://demoqa.com/sample')

    await newPage.close()
    console.log('tab closed')

    await page.bringToFront()
    console.log('returned to page')

    await expect(page).toHaveURL('https://demoqa.com/browser-windows')
})