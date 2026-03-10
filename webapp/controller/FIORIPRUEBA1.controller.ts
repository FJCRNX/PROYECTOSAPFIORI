import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import MessageToast from "sap/m/MessageToast";
import Dialog from "sap/m/Dialog";
import Button from "sap/m/Button";
import VBox from "sap/m/VBox";
import Text from "sap/m/Text";
import HTML from "sap/ui/core/HTML";

/** @namespace project1.controller */
export default class FIORIPRUEBA1 extends Controller {
    public onInit(): void {
        const oData = {
            documentos: [
                { ubicacion: "A01-01", material: "10000542", descripcion: "BOMBA HIDRAULICA T3", conteoFisico: 0, resguardo: 0, stockActual: 10, precioUnit: 500, difCant: -10, difImporte: -5000 },
                { ubicacion: "B02-04", material: "20000189", descripcion: "VALVULA CHECK 1/2", conteoFisico: 5, resguardo: 5, stockActual: 8, precioUnit: 120, difCant: 2, difImporte: 240 },
                { ubicacion: "C01-10", material: "30000999", descripcion: "ACEITE SINTETICO 5W30", conteoFisico: 20, resguardo: 0, stockActual: 20, precioUnit: 85, difCant: 0, difImporte: 0 }
            ]
        };
        this.getView().setModel(new JSONModel(oData));
    }

    public onCalculate(oEvent: any): void {
        const oModel = this.getView().getModel() as JSONModel;
        const oInput = oEvent.getSource();
        const sPath = oInput.getBindingContext().getPath();
        const oRow = oModel.getProperty(sPath);

        const fConteo = parseFloat(oRow.conteoFisico) || 0;
        const fResguardo = parseFloat(oRow.resguardo) || 0;
        const fStock = parseFloat(oRow.stockActual) || 0;
        const fPrecio = parseFloat(oRow.precioUnit) || 0;

        const fDifCant = (fConteo + fResguardo) - fStock;
        oModel.setProperty(sPath + "/difCant", fDifCant);
        oModel.setProperty(sPath + "/difImporte", fDifCant * fPrecio);
    }

    public onFinishCount(): void {
        const oDialog = new Dialog({
            title: "Firma de Validación",
            content: new HTML({
                content: "<canvas id='signature-pad' width='400' height='200' style='border:1px solid #000; background:white;'></canvas>"
            }),
            beginButton: new Button({
                text: "Confirmar",
                press: () => oDialog.close()
            }),
            endButton: new Button({
                text: "Cancelar",
                press: () => oDialog.close()
            })
        });
        this.getView().addDependent(oDialog);
        oDialog.open();
    }

    public onShowGlobalProgress(): void {
        MessageToast.show("Avance: 80% | Neto: -$12,450.00 MXN");
    }

    public onUpdateStock(): void {
        MessageToast.show("Sincronizando con SAP...");
    }
}