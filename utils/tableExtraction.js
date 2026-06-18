class TableExtraction{
    constructor(page){
        this.pagee = page
        this.table = page.locator("[name='BookTable']")
        this.dynamicTable = page.locator("#taskTable")

    }
    async tableData(rowNumber){
        const tableContent = []
        const rows = await this.table.locator('tr').all()
        const totalrows = rows.length-1
        console.log("total rows: ", totalrows)
        const selectedrow = rows[rowNumber]
        const data = await selectedrow.locator('td').allTextContents()
        tableContent.push(data)
        //console.log(data)
        console.log(`Row ${rowNumber} Data:`, tableContent)
    }
    /*async tableData2(headerNname){
        const dynamicTableContent = []
        const rows2 = await this.dynamicTable.locator('tr').all()
        const totalrows2 = rows2.length - 1
        console.log("total rows:", totalrows2)
        const selectedheader = rows2[headerNname]
        const dataC = await selectedheader.locator('th').allTextContents()
        dynamicTableContent.push(dataC)
        console.log(`Row ${headerNname} Data:`, dynamicTableContent)
    }*/
}
module.exports = {TableExtraction}