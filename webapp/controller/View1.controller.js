sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment"
], function (Controller, JSONModel, Fragment) {
    "use strict";

    return Controller.extend("com.mt.fiori.jsondata.controller.View1", {

        onInit: function () {

            var oData = {
                name: "Praveen Nalajala",
                email: "praveen@example.com",
                age: 29,
                rating: 4.7,

                address: {
                    street: "MG Road",
                    city: "Hyderabad",
                    state: "Telangana",
                    country: "India",
                    postalCode: 500001
                },

                projects: [
                    {
                        name: "SAP BTP Integration",
                        status: "Completed",
                        budget: 15000,
                        team: { members: 5 },
                        skills: ["Java", "Spring Boot", "SAP BTP"]
                    },
                    {
                        name: "Order Management API",
                        status: "In Progress",
                        budget: 8200,
                        team: { members: 3 },
                        skills: ["Node.js", "CAPM"]
                    }
                ]
            };

            oData.projects.forEach(function (p) {
                p.skillsText = (p.skills || []).join(", ");
            });

            this.getView().setModel(new JSONModel(oData), "emp");

            this.getView().setModel(new JSONModel({
                editEmployee: false,
                editProject: false
            }), "ui");
        },

        // EMPLOYEE TOGGLE
        onToggleEmployeeEdit: function (oEvent) {
            this.getView().getModel("ui")
                .setProperty("/editEmployee", oEvent.getParameter("state"));
        },

        // ADDRESS POPUP (FRAGMENT)
        onOpenAddress: async function () {

            if (!this._oAddressDialog) {
                this._oAddressDialog = await Fragment.load({
                    name: "com.mt.fiori.jsondata.fragment.dialog1",
                    controller: this
                });
                this.getView().addDependent(this._oAddressDialog);
            }

            this._oAddressDialog.setModel(
                this.getView().getModel("emp"),
                "emp"
            );

            this._oAddressDialog.open();
        },

        onCloseAddress: function () {
            this._oAddressDialog.close();
        },

        // PROJECT POPUP
        onProjectPress: async function (oEvent) {

            var oContext = oEvent.getSource().getBindingContext("emp");

            if (!this._oProjectDialog) {
                this._oProjectDialog = await Fragment.load({
                    name: "com.mt.fiori.jsondata.fragment.dialog",
                    controller: this
                });
                this.getView().addDependent(this._oProjectDialog);
            }

            this._oProjectDialog.setBindingContext(oContext, "emp");

            this.getView().getModel("ui")
                .setProperty("/editProject", false);

            this._oProjectDialog.open();
        },

        onToggleProjectEdit: function (oEvent) {
            this.getView().getModel("ui")
                .setProperty("/editProject", oEvent.getParameter("state"));
        },

        onSkillsChange: function (oEvent) {

            var sValue = oEvent.getParameter("value") || "";

            var aSkills = sValue.split(",")
                .map(s => s.trim())
                .filter(Boolean);

            var oContext = this._oProjectDialog.getBindingContext("emp");

            if (oContext) {
                var oProject = oContext.getObject();

                oProject.skills = aSkills;
                oProject.skillsText = aSkills.join(", ");

                this.getView().getModel("emp").refresh(true);
            }
        },

        onCloseProject: function () {
            this._oProjectDialog.close();
        }

    });
});