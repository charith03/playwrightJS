const { tableHeader } = require("./sintelLpSearchPrintingControl.locators");

module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \" Labels Owner Enablement\" })",
    tableContainer:"locator(\"sintel-table\")",
    tableHeader:"locator(\".scrlb-grid-header\")",
    FilterButton:"getByRole(\"button\").filter({ has: locator(\".fa-filter\") })",
    ClearFilterButton:"getByRole(\"button\", { name: \"Clear Filters\" })",
    AddnewConfigButton:"getByRole(\"button\", { name: \"Add New Configuration\" })",
    editButton:"getByRole(\"button\", { name: \"Edit\" })",
    AuditingButton:"getByRole(\"button\", { name: \"Auditing\" })",
    firstLink: "getByRole(\"link\", { name: \"First\" })",
    previousLink: "getByRole(\"link\", { name: \"Previous\" })",
    nextLink: "getByRole(\"link\", { name: \"Next\" })",
    lastLink: "getByRole(\"link\", { name: \"Last\" })"
};
