import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";

export default function SubscriptionSuccess() {
  const sessionId = new URLSearchParams(window.location.search).get("session_id") || "";
  const { data, isLoading, isError } = trpc.stripeCheckout.getCheckoutSessionStatus.useQuery(
    { sessionId },
    { enabled: !!sessionId, retry: false, refetchOnWindowFocus: false }
  );

  let title = "Payment not confirmed";
  let message = "Stripe has not confirmed a completed payment for this checkout. Subscription benefits are not confirmed here.";
  if (!sessionId) {
    title = "Missing checkout details";
    message = "Use the return link from your checkout to check its payment. This page alone does not confirm a subscription.";
  } else if (isLoading) {
    title = "Checking your payment";
    message = "Please wait while we verify this checkout with Stripe.";
  } else if (isError) {
    title = "Payment could not be verified";
    message = "Sign in with the account used for checkout, then reload this page. Do not pay again to resolve this message.";
  } else if (data?.paymentConfirmed) {
    title = "Payment confirmed";
    message = "Stripe confirmed your subscription payment. This page does not confirm that subscription benefits are active.";
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f0e8] flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-lg border border-[#2a2a2a] bg-[#141414] p-8 text-center" role="status" aria-live="polite">
        <h1 className="text-3xl font-semibold mb-3">{title}</h1>
        <p className="text-[#b8b8b8] mb-6">{message}</p>
        <Link href="/dashboard">
          <Button className="bg-[#c9a84c] text-[#0a0a0a] hover:opacity-90">Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
