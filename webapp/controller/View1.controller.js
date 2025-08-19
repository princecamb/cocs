
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("cocsapproval.controller.View1", {

        onRaiseCocsRequest: function () {
            debugger;
            var url = "spa_process_destination/workflow/rest/v1/workflow-instances";
            var sUrl = this._getExternalServiceRuntimeBaseURL() + url;
debugger
            var payload = {
                definitionId: "us10.3543c9a4trial.cocsemp.cocsapproval",
                context: {
                    emp_id: "40027087" // Replace with dynamic value from UI input
                }
            };
            debugger
            // console.log(sUrl);

            $.ajax({
                url: sUrl,
                type: "POST",
                dataType: "json",
                contentType: "application/json",
                data: JSON.stringify(payload),
                beforeSend: function (xhr) {
                    xhr.setRequestHeader("Accept", "application/json");
                },
                success: function (response) {
                    console.log("Success: ", response);
                }.bind(this),
                error: function (error) {
                    console.log("Error in POST call:", error);
                }
            });

//          $.ajax({
//     url: "/spa_process_destination/workflow/rest/v1/workflow-instances",
//     type: "POST",
//     dataType: "json",
//     contentType: "application/json",
//     data: JSON.stringify(payload),
//     success: function (response) {
//         console.log("Workflow started successfully:", response);
//         MessageToast.show("Workflow started!");
//     }.bind(this),
//     error: function (error) {
//         console.error("Error in POST call:", error);
//         MessageToast.show("Failed to start workflow");
//     }
// });
 },

       

        _getExternalServiceRuntimeBaseURL: function () {
            var oComponent = sap.ui.core.Component.getOwnerComponentFor(this.getView());
            debugger

            if (oComponent) {
                var sAppId = oComponent.getManifestEntry("/sap.app/id");
                var sAppPath = sAppId.replaceAll(".", "/");
                debugger
                var sAppModulePath = this.getOwnerComponent().getManifestObject()._oBaseUri._string;
                return sAppModulePath;
            } else {
                console.error("Component could not be found.");
                return "";
            }
        }

    });
});
