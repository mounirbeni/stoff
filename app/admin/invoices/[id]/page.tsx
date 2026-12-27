import BillingDoc from "@/components/BillingDoc";

export default function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  return <BillingDoc kind="invoice" params={params} />;
}
