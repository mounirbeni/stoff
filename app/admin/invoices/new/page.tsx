import BillingForm from "@/components/BillingForm";

export default function NewInvoice({ searchParams }: { searchParams: Promise<{ riad?: string; job?: string }> }) {
  return <BillingForm kind="invoice" searchParams={searchParams} />;
}
