module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \"HUB Information\" })",
    tableContainer:"locator(\"sintel-table\")",
    FilterButton:"getByRole(\"button\").filter({ has: locator(\".fa-filter\") })",
    ClearFilterButton:"getByRole(\"button\", { name: \"Clear Filter\" })",
    CreateNewHubButton:"getByRole(\"button\", { name: \"Create New Hub\" })",
    editButton:"getByRole(\"button\", { name: \"Edit Hub\" })",
    editbuinessUnitButton:"getByRole(\"button\", { name: \"Edit HUB/Business Unit\" })",
    firstLink:"getByRole(\"link\", { name: \"First\" })",
    previousLink:"getByRole(\"link\", { name: \"Previous\" })",
    nextLink:"getByRole(\"link\", { name: \"Next\" })",
    lastLink:"getByRole(\"link\", { name: \"Last\" })"
};
