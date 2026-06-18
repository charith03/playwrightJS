module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \"Action - V2\" })",
    tableContainer:"locator(\"sintel-table\")",
    FilterButton:"getByRole(\"button\").filter({ has: locator(\".fa-filter\") })",
    ClearFilterButton:"getByRole(\"button\", { name: \" Clean filters\" })",
    ReloadButton:"getByRole(\"button\", { name: \" Reload Screen\" })",
    NewActionButton:"getByRole(\"button\", { name: \" New Action\" })",
    editButton:"getByRole(\"button\", { name: \" Edit Action\" })",
    firstLink:"getByRole(\"link\", { name: \"First\" })",
    previousLink:"getByRole(\"link\", { name: \"Previous\" })",
    nextLink:"getByRole(\"link\", { name: \"Next\" })",
    lastLink:"getByRole(\"link\", { name: \"Last\" })"
};
