sap.ui.define([
	"./BaseController",
	"sap/m/MessageToast"
], function (BaseController, MessageToast) {
	"use strict";

	return BaseController.extend("com.sap.rootcause.controller.AiRecommendations", {

		onGetRecommendations: function () {
			const oTextArea = this.byId("incidentInput");
			const sValue = oTextArea ? oTextArea.getValue() : "";
			if (!sValue.trim()) {
				MessageToast.show("Please enter an incident description first.");
				return;
			}
			MessageToast.show("Sending to AI engine for analysis…");
		},

		onClearInput: function () {
			const oTextArea = this.byId("incidentInput");
			if (oTextArea) {
				oTextArea.setValue("");
			}
			MessageToast.show("Input cleared.");
		}

	});
});