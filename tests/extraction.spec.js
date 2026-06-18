import { test, expect } from "@playwright/test";
test('extraction', async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");
    const loginDetails = (await page.locator('#login_credentials').innerText())
    const loginUsernames = loginDetails.replace('Accepted usernames are:', "").trim().split('\n')
   // console.log(loginUsernames)
    const passwordDetails = await page.locator('.login_password').innerText();
    const password = passwordDetails.replace('Password for all users:', '').trim()
    //console.log(password)
    let credentials = [];
    for (let i = 0; i < loginUsernames.length; i++) {
        credentials.push({
            username: loginUsernames[i],
            password: password
        })
    }
    console.log(credentials)
});