sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, JSONModel, Filter, FilterOperator, Sorter) {
    "use strict";
    return Controller.extend("ui5.crud.ui5crud.controller.Overview", {
        onInit() {
            // console.log("on-init");
            // this.onReadAll();
        },

        onReadAll: function () {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            oModel.read("/Products", {
                success: function (oData) {
                    console.log({ oData })
                    var jModel = new JSONModel(oData);
                    that.getView().byId("idProduct").setModel(jModel, "json");
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        },

        onReadFilters: function () {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            var oFilter = new Filter({
                path: "Rating",
                operator: FilterOperator.EQ,
                value1: "3"
            });
            oModel.read("/Products", {
                filters: [oFilter],
                success: function (oData) {
                    console.log({ oData })
                    var jModel = new JSONModel(oData);
                    that.getView().byId("idProduct").setModel(jModel, "json");
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        },

        onReadSorter: function () {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            var oSorter = new Sorter("Price", true);
            oModel.read("/Products", {
                sorters: [oSorter],
                success: function (oData) {
                    var jModel = new JSONModel(oData);
                    that.getView().byId("idProduct").setModel(jModel, "json");
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        },
        onReadParameters: function () {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            oModel.read("/Products", {
                urlParameters: { $skip: 1, $top: 2 },
                success: function (oData) {
                    var jModel = new JSONModel(oData);
                    that.getView().byId("idProduct").setModel(jModel, "json");
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        },
        onReadKey: function () {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            const key = 1;
            oModel.read(`/Products(${key})`, {
                success: function (oData) {
                    console.log({ oData })
                    var jModel = new JSONModel({ results: [oData] });
                    that.getView().byId("idProduct").setModel(jModel, "json");
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        },
        onEditPress: function (oEvent) {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            oModel.setUseBatch(false);
            if (oEvent.getSource().getText() === "Edit") {
                oEvent.getSource().setText("Submit");
                oEvent.getSource().getParent().getParent().getCells()[3].setEditable(true);

            } else {
                oEvent.getSource().setText("Edit");
                oEvent.getSource().getParent().getParent().getCells()[3].setEditable(false);

                var oInput = oEvent.getSource().getParent().getParent().getCells()[3].getValue();
                var oId = oEvent.getSource().getBindingContext().getProperty("ID");
                oModel.update(`/Products(${oId})`, {
                    Rating: oInput
                }, {
                    success: function (oData) {
                        // that.onReadAll();
                        that.getView().byId("idProduct").getModel().refresh();
                    },
                    error: function (oError) {
                        console.error({ oError });
                    }
                })
            }

        },
        onDeletePress: function (oEvent) {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            oModel.setUseBatch(false);
            var oId = oEvent.getSource().getBindingContext().getProperty("ID");
            oModel.remove(`/Products(${oId})`, {
                success: function (oData) {
                    // that.onReadAll();
                    that.getView().byId("idProduct").getModel().refresh();
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        },
        onDuplicatePress: function (oEvent) {
            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            oModel.setUseBatch(false);
            var oDuplicateData = oEvent.getSource().getBindingContext().getObject();
            oDuplicateData.ID = oDuplicateData.ID + 100;
            oModel.create("/Products", oDuplicateData, {
                success: function (oData) {
                    // that.onReadAll();
                    that.getView().byId("idProduct").getModel().refresh();
                },
                error: function (oError) {
                    console.error({ oError });
                }
            })
        }
    });
});