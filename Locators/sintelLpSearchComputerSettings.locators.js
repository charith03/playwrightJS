module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \" Computers \" })",
    tableContainer:"locator(\"sintel-table\")",
    FilterButton:"getByRole(\"button\").filter({ has: locator(\".fa-filter\") })",
    ClearFilterButton:"getByRole(\"button\", { name: \" Clear Filters\" })",
    AddnewConfigButton:"getByRole(\"button\", { name: \"Add New Configuration\" })",
    editButton:"getByRole(\"button\", { name: \"Edit\" })",
    deleteButton:"getByRole(\"button\", { name: \"Delete\" })",
    AuditButton:"getByRole(\"button\", { name: \"Auditing\" })",
    firstLink: "getByRole(\"link\", { name: \"First\" })",
    previousLink: "getByRole(\"link\", { name: \"Previous\" })",
    nextLink: "getByRole(\"link\", { name: \"Next\" })",
    lastLink: "getByRole(\"link\", { name: \"Last\" })"
};

