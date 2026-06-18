const { connect } = require("node:http2");

module.exports = {
    pageTitle:"getByRole(\"heading\", { name: \"Printer Command (Customer)\" })",
    Printerlabel:"getByText(\"Printer \")",
    PortLabel:"getByText(\"Port \")",
    PrinterField:"getByRole(\"textbox\").nth(0)",
    PortField:"getByRole(\"textbox\").nth(1)",
    ClearButton:"getByRole(\"button\", { name: \"Clear\" })",
    connectButton:"getByRole(\"button\", { name: \"Connect\" })",
    disconnectButton:"getByRole(\"button\", { name: \"Disconnect\" })"
};
