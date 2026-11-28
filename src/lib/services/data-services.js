import { supabase } from "./supabase";

export const getInvoices = async ({ filter }) => {
  let query = supabase
    .from("invoices")
    .select(
      "id,createdAt:created_at,paymentDue:payment_due,description,paymentTerms:payment_terms,status,subtotal,total,discount,discountType:discount_type,discountAmount:discount_amount,taxRate:tax_rate,taxAmount:tax_amount,clientName:client_name,clientEmail:client_email,clientStreet:client_street,clientCity:client_city,clientPostCode:client_post_code,clientCountry:client_country,senderStreet:sender_street,senderCity:sender_city,senderPostCode:sender_post_code,senderCountry:sender_country,items:invoice_items(*)",
      {
        count: "exact",
      },
    )
    .order("created_at", { ascending: false });

  // ## Filter ##
  if (filter && filter.value) {
    const method = filter.method || (Array.isArray(filter.value) ? "in" : "eq");

    query = query[method](filter.field, filter.value);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error(`${error.message}`);
    throw new Error("Failed to load invoices. Please check your connection.");
  }

  const invoices = data.map((invoice) => ({
    id: invoice.id,
    createdAt: invoice.createdAt,
    paymentDue: invoice.paymentDue,
    description: invoice.description,
    paymentTerms: invoice.paymentTerms,
    status: invoice.status,
    subtotal: invoice.subtotal,
    total: invoice.total,
    discount: invoice.discount,
    discountAmount: invoice.discountAmount,
    discountType: invoice.discountType,
    taxRate: invoice.taxRate,
    taxAmount: invoice.taxAmount,
    clientName: invoice.clientName,
    clientEmail: invoice.clientEmail,
    senderAddress: {
      street: invoice.senderStreet,
      city: invoice.senderCity,
      postcode: invoice.senderPostCode,
      country: invoice.senderCountry,
    },
    clientAddress: {
      street: invoice.clientStreet,
      city: invoice.clientCity,
      postcode: invoice.clientPostCode,
      country: invoice.clientCountry,
    },
    items: invoice.items || [],
  }));

  return { invoices, count };
};

export async function getInvoice(id) {
  const { data: invoice, error } = await supabase
    .from("invoices")
    .select(
      "id,createdAt:created_at,paymentDue:payment_due,description,paymentTerms:payment_terms,status,subtotal,total,discount,discountAmount:discount_amount,discountType:discount_type,taxRate:tax_rate,taxAmount:tax_amount,clientName:client_name,clientEmail:client_email,clientStreet:client_street,clientCity:client_city,clientPostCode:client_post_code,clientCountry:client_country,senderStreet:sender_street,senderCity:sender_city,senderPostCode:sender_post_code,senderCountry:sender_country,items:invoice_items(*)",
    )
    .eq("id", id)
    .single();

  // await new Promise((resolve) => setTimeout(resolve, 3000));

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("Database Error", error.message);
    throw new Error("Could not load invoice details.");
  }

  if (!invoice) {
    return null;
  }

  return {
    id: invoice.id,
    createdAt: invoice.createdAt,
    paymentDue: invoice.paymentDue,
    description: invoice.description,
    paymentTerms: invoice.paymentTerms,
    status: invoice.status,
    subtotal: invoice.subtotal,
    total: invoice.total,
    discount: invoice.discount,
    discountType: invoice.discountType,
    discountAmount: invoice.discountAmount,
    taxRate: invoice.taxRate,
    taxAmount: invoice.taxAmount,
    clientName: invoice.clientName,
    clientEmail: invoice.clientEmail,
    senderAddress: {
      street: invoice.senderStreet,
      city: invoice.senderCity,
      postcode: invoice.senderPostCode,
      country: invoice.senderCountry,
    },
    clientAddress: {
      street: invoice.clientStreet,
      city: invoice.clientCity,
      postcode: invoice.clientPostCode,
      country: invoice.clientCountry,
    },
    items: invoice.items || [],
  };
}

export async function createInvoiceApi(newInvoice) {
  const { data, error } = await supabase
    .from("invoices")
    .insert([newInvoice])
    .select()
    .single();

  if (error) {
    console.error(error.message);
    throw new Error("Failed to create invoice. Please check your details.");
  }

  return data;
}

export async function deleteInvoiceApi(invoiceId) {
  const { error } = await supabase
    .from("invoices")
    .delete()
    .eq("id", invoiceId);

  if (error) {
    console.error(error.message);
    throw new Error("Failed to delete invoice.");
  }
}

export async function deleteInvoiceItemsApi(invoiceId) {
  const { error } = await supabase
    .from("invoice_items")
    .delete()
    .eq("invoice_id", invoiceId);

  if (error) {
    console.error(error.message);
    throw new Error("Could not process invoice items.");
  }
}

export async function createInvoiceItemsApi(newInvoiceItems) {
  const { data, error } = await supabase
    .from("invoice_items")
    .insert(newInvoiceItems)
    .select();

  if (error) {
    console.error(error.message);
    throw new Error("Failed to save invoice items.");
  }

  return data;
}

export async function updateInvoiceApi({ id, updatedData }) {
  const { data, error } = await supabase
    .from("invoices")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) {
    console.error(error.message);
    throw new Error("Failed to update invoice.");
  }

  return data;
}
