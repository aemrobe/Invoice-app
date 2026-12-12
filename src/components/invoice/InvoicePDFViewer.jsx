"use client";

import { PDFViewer } from "@react-pdf/renderer";
import InvoicePDFDocument from "./InvoicePDFDocument";

function InvoicePDFViewer({ invoice }) {
  return (
    <PDFViewer style={{ width: "100%", height: "90vh" }}>
      <InvoicePDFDocument invoice={invoice} />
    </PDFViewer>
  );
}

export default InvoicePDFViewer;
