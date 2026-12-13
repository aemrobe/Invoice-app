export function exportInvoicesToCSV(invoices) {
  if (!invoices || invoices.length === 0) return;

  // Define CSV headers
  const headers = [
    "Invoice ID",
    "Client Name",
    "Client Email",
    "Payment Due",
    "Subtotal",
    "Discount Type",
    "Discount Input",
    "Discount",
    "Tax Rate",
    "Tax",
    "Total",
    "Status",
  ];

  // This will be turned into arrays of array in which each array is a row. a comma separated values are columns
  const rows = invoices.map((inv) => {
    const safeClientName = (inv.clientName || "").replace(/"/g, '""');

    return [
      inv.id,
      `"${safeClientName}"`, // Wrap in quotes in case names contain commas
      inv.clientEmail ?? "",
      inv.paymentDue ?? "",
      inv.subtotal ?? 0,
      inv.discountType ?? "",
      inv.discount ?? 0,
      inv.discountAmount ?? 0,
      inv.taxRate ?? 0,
      inv.taxAmount ?? 0,
      inv.total ?? 0,
      inv.status ?? "draft",
    ];
  });

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.setAttribute("href", url);
  link.setAttribute(
    "download",
    `invoices-export-${new Date().toISOString().split("T")[0]}.csv`,
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
