sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.sap.rootcause",
		defaults: {
			page: "ui5://test-resources/com/sap/rootcause/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/sap/rootcause/",
				never: "test-resources/com/sap/rootcause/"
			},
			loader: {
				paths: {
					"com/sap/rootcause": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.sap.rootcause"
			},
			"integration/opaTests": {
				title: "Integration tests for com.sap.rootcause"
			}
		}
	};
});
