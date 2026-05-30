sap.ui.define(function () {
	"use strict";

	return {

		/**
		 * Generic value formatter (legacy).
		 */
		formatValue: function (value) {
			return value && value.toUpperCase();
		},

		/**
		 * Maps an incident Priority string to an sap.ui.core.ValueState.
		 * Critical → Error (red)
		 * High     → Warning (orange)
		 * Medium   → Information (blue)
		 * Low      → Success (green)
		 * @param {string} sPriority
		 * @returns {string} ValueState
		 */
		priorityState: function (sPriority) {
			switch (sPriority) {
				case "Critical": return "Error";
				case "High":     return "Warning";
				case "Medium":   return "Information";
				case "Low":      return "Success";
				default:         return "None";
			}
		},

		/**
		 * Maps an incident Status string to an sap.ui.core.ValueState.
		 * @param {string} sStatus
		 * @returns {string} ValueState
		 */
		statusState: function (sStatus) {
			switch (sStatus) {
				case "Open":          return "Error";
				case "Investigating": return "Warning";
				case "Escalated":     return "Error";
				case "Resolved":      return "Success";
				default:              return "None";
			}
		},

		/**
		 * Maps an incident Status string to a SAP icon URI.
		 * @param {string} sStatus
		 * @returns {string} icon URI
		 */
		statusIcon: function (sStatus) {
			switch (sStatus) {
				case "Open":          return "sap-icon://status-error";
				case "Investigating": return "sap-icon://status-in-process";
				case "Escalated":     return "sap-icon://status-negative";
				case "Resolved":      return "sap-icon://status-completed";
				default:              return "";
			}
		}
	};
});