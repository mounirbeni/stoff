import BillingDoc from "@/components/BillingDoc";

export default function QuotePage({ params }: { params: Promise<{ id: string }> }) {
  return <BillingDoc kind="quote" params={params} />;
}
