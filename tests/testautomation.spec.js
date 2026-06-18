import {test, expect} from "@playwright/test"
import { FormDetails } from "../utils/formdetails"
import { Buttons } from "../utils/buttons"
import { Alerts } from "../utils/alerts"
import { FileHandling } from "../utils/Filehandling"
import { TableExtraction } from "../utils/tableExtraction"
import { DragDrop } from "../utils/dragDrop"


test('endToend', async({page})=>{
    const formdetails = new FormDetails(page)
    const alertspage = new Alerts(page)
    const buttonpage = new Buttons(page)
    const filehandlingpage = new FileHandling(page)
    const tablextractionpage = new TableExtraction(page)
    const dragdroppage = new DragDrop(page)
    await formdetails.homePage()
    await formdetails.fillForm("ram charan", "abc@gmail.com", "9090909090", "gachibowli, hyderabad, TN, India")
    await buttonpage.selectGender()
    await buttonpage.selectDay()
    await buttonpage.selectCountry()
    await buttonpage.selectColor()
    await buttonpage.selectAnimal()
    await buttonpage.pickDate('2002-02-13','2002-03-30')
    //await formdetails.fillDate("03/06/2003")
    await filehandlingpage.uploadFiles()
    await tablextractionpage.tableData(3)
    //await tablextractionpage.tableData2(3)
    await formdetails.clickButton()
    await buttonpage.copyfunction()
    await dragdroppage.performDragDrop()
    /*page.on('dialog', async(dial)=>{
        console.log(dial.message())
        await dial.accept()
    })*/
    await alertspage.alertsDailog()
    await formdetails.sectionFillings("this is paragrap 1", "this is paragrap 2", "this is paragrap 3")
    
    /*await buttonpage.selectGender()
    await buttonpage.getDays(1)
    await buttonpage.getCountries(3)
    await buttonpage.getColors(2)
    await buttonpage.getAnimals(4)*/

})