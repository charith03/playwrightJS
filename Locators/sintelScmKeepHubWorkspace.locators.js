module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \"New HUB\" })",
    IdLabel:"getByText(\"ID \")",
    HubGroupLabel:"getByText(\"Hub Group \")",
    PurposeLabel:"getByText(\"Purpose \")",
    StatusLabel:"getByText(\"Status \")",
    Idfield:"locator(\"input.form-control\").nth(0)",
    HubGroupfield:"locator(\"input.form-control\").nth(1)",
    PurposeField:"locator(\"select.form-select.form-control\").nth(0)",
    StatusField:"locator(\"select.form-select.form-control\").nth(1)"

};

module.exports = {
    pageTitle: "//h1[normalize-space()='New HUB']",

    IdLabel: "//*[@title='ID']",
    HubGroupLabel: "//*[normalize-space()='Hub Group']",
    PurposeLabel: "//*[normalize-space()='Purpose']",
    StatusLabel: "//*[normalize-space()='Status']",

    Idfield: "(//input[contains(@class,'form-control')])[1]",
    HubGroupfield: "(//input[contains(@class,'form-control')])[2]",

    PurposeField: "(//select[contains(@class,'form-select') and contains(@class,'form-control')])[1]",
    StatusField: "(//select[contains(@class,'form-select') and contains(@class,'form-control')])[2]"
};

