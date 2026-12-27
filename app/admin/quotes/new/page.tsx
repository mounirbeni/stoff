import BillingForm from "@/components/BillingForm";

export default function NewQuote({ searchParams }: { searchParams: Promise<{ riad?: string; job?: string }> }) {
  return <BillingForm kind="quote" searchParams={searchParams} />;
}
