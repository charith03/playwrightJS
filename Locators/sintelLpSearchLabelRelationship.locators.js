module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \" Layout Relationsh\" })",
    tableContainer:"locator(\".sintel-table\")",
    FilterButton:"getByRole(\"button\").filter({ has: locator(\".fa-filter\") })",
    ClearFilterButton:"getByRole(\"button\", { name: \" Clear Filters\" })",
    AddnewConfigButton:"getByRole(\"button\", { name: \"Add New Configuration\" })",
    exportCsvButton:"getByRole(\"button\", { name: \"Export data as CSV\" })",
    MenuButton:"getByRole(\"button\", { name: \"Menu\" })",
    AuditingButton:"getByRole(\"button\", { name: \"Auditing\" })",
    viewHubButton:"getByRole(\"button\", { name: \"View Hub Companies\" })",
    firstLink: "getByRole(\"link\", { name: \"First\" })",
    previousLink: "getByRole(\"link\", { name: \"Previous\" })",
    nextLink: "getByRole(\"link\", { name: \"Next\" })",
    lastLink: "getByRole(\"link\", { name: \"Last\" })"
};
