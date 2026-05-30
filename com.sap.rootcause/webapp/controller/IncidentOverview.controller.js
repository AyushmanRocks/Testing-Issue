sap.ui.define([
	"./BaseController",
	"sap/ui/model/json/JSONModel",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"sap/m/MessageToast"
], function (BaseController, JSONModel, Filter, FilterOperator, MessageToast) {
	"use strict";

	// ── Static sample data ────────────────────────────────────────
	var INCIDENTS = [
		{ id: "INC1023", system: "S4HANA",         priority: "High",     status: "Open",          date: "2026-03-06" },
		{ id: "INC1022", system: "BTP",             priority: "Medium",   status: "Investigating", date: "2026-03-05" },
		{ id: "INC1021", system: "Ariba",           priority: "Critical", status: "Escalated",     date: "2026-03-05" },
		{ id: "INC1020", system: "SuccessFactors",  priority: "Low",      status: "Resolved",      date: "2026-03-04" },
		{ id: "INC1019", system: "S4HANA",          priority: "Medium",   status: "Open",          date: "2026-03-03" }
	];

	return BaseController.extend("com.sap.rootcause.controller.IncidentOverview", {

		// ── Lifecycle ───────────────────────────────────────────────
		onInit: function () {
			var oModel = new JSONModel({ items: INCIDENTS });
			this.getView().setModel(oModel, "incidents");
		},

		// ── Filter handlers ─────────────────────────────────────────
		onFilterChange: function () {
			this._applyFilters();
		},

		onResetFilters: function () {
			this.byId("priorityFilter").setSelectedKey("");
			this.byId("systemFilter").setSelectedKey("");
			this._applyFilters();
			MessageToast.show("Filters cleared.");
		},

		// ── Private helpers ─────────────────────────────────────────
		_applyFilters: function () {
			var oTable   = this.byId("incidentsTable");
			var oBinding = oTable.getBinding("items");
			var aFilters = [];

			var sPriority = this.byId("priorityFilter").getSelectedKey();
			if (sPriority) {
				aFilters.push(new Filter("priority", FilterOperator.EQ, sPriority));
			}

			var sSystem = this.byId("systemFilter").getSelectedKey();
			if (sSystem) {
				aFilters.push(new Filter("system", FilterOperator.EQ, sSystem));
			}

			// Combine with AND logic when both filters are active
			oBinding.filter(
				aFilters.length > 0
					? [new Filter({ filters: aFilters, and: true })]
					: []
			);
		}

	});
});