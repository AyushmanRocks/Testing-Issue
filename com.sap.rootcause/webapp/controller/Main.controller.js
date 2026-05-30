sap.ui.define([
	"./BaseController",
	"sap/m/MessageToast"
], function (BaseController, MessageToast) {
	"use strict";

	return BaseController.extend("com.sap.rootcause.controller.Main", {

		/**
		 * Header — Refresh Data button
		 */
		onRefreshData: function () {
			console.log("Refreshing dashboard data");
			MessageToast.show("Refreshing dashboard data…");
		},

		/**
		 * Header — View Alerts button
		 */
		onViewAlerts: function () {
			console.log("Opening Alerts");
			MessageToast.show("Opening Alerts");
		},

		/**
		 * Navigation tile — Incident Overview
		 */
		onIncidentOverview: function () {
			console.log("Opening Incident Overview");
			this.navTo("incidentOverview");
		},

		/**
		 * Navigation tile — Root Cause Analytics
		 */
		onRootCauseAnalytics: function () {
			console.log("Opening Root Cause Analytics");
			this.navTo("rootCauseAnalytics");
		},

		/**
		 * Navigation tile — AI Recommendations
		 */
		onAiRecommendations: function () {
			console.log("Opening AI Recommendations");
			this.navTo("aiRecommendations");
		}

	});
});