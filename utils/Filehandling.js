class FileHandling {
    constructor(page) {
        this.page = page
        this.singleFile = page.locator("#singleFileInput")
        this.Usingle = page.getByRole('button', { name: 'Upload Single File' })
        this.multipleFile = page.locator("#multipleFilesInput")
        this.Msingle = page.getByRole('button', { name: 'Upload Multiple Files' })
    }

    async uploadFiles() {
        await this.singleFile.setInputFiles("C:/Users/charith.b/Downloads/error-context");
        await this.Usingle.click();
        await this.multipleFile.setInputFiles([
            "C:/Users/charith.b/Downloads/context2.md",
            "C:/Users/charith.b/Downloads/context1.md"
        ])
        await this.Msingle.click()
    }
}

module.exports = { FileHandling }
