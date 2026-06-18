class Alerts {
    constructor(page) {
        this.page = page
        this.alert1 = page.locator("#alertBtn")
        this.alert2 = page.locator("#confirmBtn")
        this.alert3 = page.locator("#promptBtn")
    }

    async alertsDailog() {
        this.page.on('dialog', async (dialog) => {
            console.log(dialog.message())
            await dialog.accept()
        })

        await this.alert1.click()
        await this.alert2.click()
        await this.alert3.click()
    }
}

module.exports = { Alerts }