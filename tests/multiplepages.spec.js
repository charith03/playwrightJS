import { test, expect } from "@playwright/test";

test("handling multiple pages", async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const [newPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("#PopUp").click(),
        console.log("closed pop-up"),
        page.getByRole('button', { name: 'New Tab' }).click(),
        console.log("closed tab")
    ]);

    await newPage.close();
    await page.bringToFront();
});