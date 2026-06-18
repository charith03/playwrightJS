class FormDetails{
    constructor(page){
        this.page = page
        this.gotopage = "https://testautomationpractice.blogspot.com/2018/09/automation-form.html"
        this.nameBlank = page.getByPlaceholder("Enter Name")
        this.emailBlank = page.getByPlaceholder("Enter EMail")
        this.phoneBlank = page.getByPlaceholder("Enter Phone")
        this.dynamicButtonStart = page.getByRole('button', {name:"start"})
        this.dynamicButtonStop = page.getByRole('button', {name:"stop"})
        this.selectDate1 = page.locator("#datepicker")
        this.selectDate2 = page.locator("#txtDate")
        this.blankPage = page.locator("#main")
        this.addressBlank = page.locator("#textarea")
        this.section1 = page.locator("#input1")
        this.section2 = page.locator("#input2")
        this.section3 = page.locator("#input3")
        this.sec1Button = page.locator("#btn1")
        this.sec2Button = page.locator("#btn2")
        this.sec3Button = page.locator("#btn3")
    }
    async homePage(){
        await this.page.goto(this.gotopage)
    }
    async fillForm(name, email, phoneN, address){
        await this.nameBlank.fill(name)
        await this.emailBlank.fill(email)
        await this.phoneBlank.fill(phoneN)
        await this.addressBlank.fill(address)
    }
    async fillDate(date1, date2){
        await this.selectDate1.fill(date1)
        await this.blankPage.click()
        //await this.selectDate2.fill(date2)
        //await this.blankPage.click()
    }
    async sectionFillings(para1, para2, para3){
        await this.section1.fill(para1)
        await this.sec1Button.click()
        await this.section2.fill(para2)
        await this.sec2Button.click()
        await this.section3.fill(para3)
        await this.sec3Button.click()
    }
    async clickButton(){
        await this.dynamicButtonStart.click()
        await this.dynamicButtonStop.click()
    }
}
module.exports = {FormDetails}