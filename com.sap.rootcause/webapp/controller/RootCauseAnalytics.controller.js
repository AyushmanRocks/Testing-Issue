sap.ui.define([
	"./BaseController",
	"sap/m/MessageToast"
], function (BaseController, MessageToast) {
	"use strict";

	return BaseController.extend("com.sap.rootcause.controller.RootCauseAnalytics", {

		onRunAnalysis: function () {
			MessageToast.show("Running root cause analysis…");
		}

	});
});