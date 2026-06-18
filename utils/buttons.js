class Buttons {
    constructor(page) {
        this.page = page;
        this.genderM = page.locator("[value='male']")
        this.Day1 = page.locator("#monday")
        this.Day2 = page.locator("#sunday")
        this.Day3 = page.locator("#tuesday")
        this.Day4 = page.locator("#wednesday")
        this.Day5 = page.locator("#thursday")
        this.Day6 = page.locator("#friday")
        this.Day7 = page.locator("#saturday")
        this.country = page.locator("#country")
        this.color = page.locator("#colors")
        this.animals = page.locator("#animals")
        this.startDate = page.getByPlaceholder("Start Date")
        this.endDate = page.getByPlaceholder("End Date")
        this.dateButton = page.locator(".submit-btn")
        this.copyButton = page.getByRole('button', {name:'Copy Text'})

    }
    async selectGender() {
        await this.genderM.click()
    }
    async selectDay(){
        await this.Day1.click()
        await this.Day3.click()
        await this.Day7.click()
    }
    async selectCountry() {
        await this.country.selectOption("india");
    }
    async selectColor(){
        await this.color.selectOption("Yellow")
    }
    async selectAnimal(){
        await this.animals.selectOption("cheetah")
    }
    async pickDate(sdate, edate) {
    await this.startDate.click();
    await this.startDate.fill(sdate);
    await this.endDate.click();
    await this.endDate.fill(edate);
    await this.dateButton.click()
    }
    async copyfunction(){
        await this.copyButton.dblclick()
    }

}

module.exports = {Buttons}