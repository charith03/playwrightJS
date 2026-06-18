module.exports = {
    pageTitle:"getByRole(\"heading\", {name: \"ASN Validation Classic View\" })",
    tableContainer:"locator(\"sintel-table\")",
    FilterButton:"getByRole(\"button\").filter({has: locator(\".fa-filter\") })",
    ClearFilterButton:"getByRole(\"button\",{name:\"Clear Filters\"})",
    exportCsvButton:"getByRole(\"button\", { name: \"Export data as CSV\" })",
};

module.exports = {
    pageTitle: "//h1[normalize-space()='ASN Validation Classic View']",
    
    tableContainer: "//sintel-table",
    
    FilterButton: "//button[.//i[contains(@class,'fa-filter')]]",
    
    ClearFilterButton: "//button[contains(@title,'Clear Filter')]",
    
    exportCsvButton: "//button[@title='Export data as CSV' or @aria-label='Export data as CSV']"
};

