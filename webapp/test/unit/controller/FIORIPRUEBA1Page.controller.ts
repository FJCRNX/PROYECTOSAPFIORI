/*global QUnit*/
import Controller from "project1/controller/FIORIPRUEBA1.controller";

QUnit.module("FIORIPRUEBA1 Controller");

QUnit.test("I should test the FIORIPRUEBA1 controller", function (assert: Assert) {
	const oAppController = new Controller("FIORIPRUEBA1");
	oAppController.onInit();
	assert.ok(oAppController);
});