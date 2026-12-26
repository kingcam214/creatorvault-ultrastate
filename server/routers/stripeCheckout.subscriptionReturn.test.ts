import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "../_core/context";
import { stripeCheckoutRouter } from "./stripeCheckout";
import SubscriptionSuccess from "../../client/src/pages/SubscriptionSuccess";

const mocks = vi.hoisted(() => ({
  create: vi.fn(), retrieve: vi.fn(), select: vi.fn(), query: vi.fn(),
}));
vi.mock("../_core/stripe", () => ({ stripe: { checkout: { sessions: { create: mocks.create, retrieve: mocks.retrieve } } } }));
vi.mock("../db", () => ({ db: { select: mocks.select } }));
vi.mock("@/lib/trpc", () => ({ trpc: { stripeCheckout: { getCheckoutSessionStatus: { useQuery: mocks.query } } } }));
vi.mock("wouter", () => ({ Link: ({ children, href }: { children: React.ReactNode; href: string }) => React.createElement("a", { href }, children) }));
vi.mock("@/components/ui/button", () => ({ Button: ({ children }: { children: React.ReactNode }) => React.createElement("button", null, children) }));

const tier = { id: 17, creatorId: 42, name: "Synthetic tier", description: "Synthetic description", priceInCents: 1099, billingInterval: "monthly" };
const caller = (fanId: number | null = 7) => stripeCheckoutRouter.createCaller({ user: fanId === null ? null : { id: fanId } } as unknown as TrpcContext);
const paidSession = { id: "cs_test_owned", mode: "subscription", status: "complete", payment_status: "paid", metadata: { tierId: "17", creatorId: "42", fanId: "7" } };

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("VITE_APP_URL", "");
  vi.stubEnv("APP_URL", "");
  mocks.select.mockReturnValue({ from: () => ({ where: () => Promise.resolve([tier]) }) });
  mocks.create.mockResolvedValue({ id: "cs_test_synthetic", url: "https://checkout.stripe.test/synthetic" });
  mocks.retrieve.mockResolvedValue(paidSession);
  mocks.query.mockReturnValue({ data: undefined, isLoading: false, isError: false });
  vi.stubGlobal("window", { location: { search: "" } });
  // The repository's node-only Vitest config uses the classic JSX transform.
  vi.stubGlobal("React", React);
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

function page(search: string, result: { data?: { paymentConfirmed: boolean; creatorId: number }; isLoading?: boolean; isError?: boolean } = {}) {
  vi.stubGlobal("window", { location: { search } });
  mocks.query.mockReturnValue({ data: undefined, isLoading: false, isError: false, ...result });
  return renderToStaticMarkup(React.createElement(SubscriptionSuccess));
}

describe("subscription payment return URLs", () => {
  it("uses production success and creator cancellation URLs when both environment URLs are unset", async () => {
    await caller().createCheckoutSession({ tierId: tier.id });
    expect(mocks.create).toHaveBeenCalledWith(expect.objectContaining({
      success_url: "https://creatorvault.live/subscription-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "https://creatorvault.live/subscribe/42",
    }));
  });
  it("uses APP_URL as the secondary origin, matching the existing offer checkout", async () => {
    vi.stubEnv("APP_URL", "https://app.synthetic.invalid");
    await caller().createCheckoutSession({ tierId: tier.id });
    expect(mocks.create.mock.calls[0][0]).toMatchObject({
      success_url: "https://app.synthetic.invalid/subscription-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "https://app.synthetic.invalid/subscribe/42",
    });
  });
  it("gives VITE_APP_URL priority and never substitutes tier.id for creatorId", async () => {
    vi.stubEnv("APP_URL", "https://ignored.synthetic.invalid");
    vi.stubEnv("VITE_APP_URL", "https://vite.synthetic.invalid");
    await caller().createCheckoutSession({ tierId: tier.id });
    expect(mocks.create.mock.calls[0][0]).toMatchObject({
      success_url: "https://vite.synthetic.invalid/subscription-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "https://vite.synthetic.invalid/subscribe/42",
    });
    expect(mocks.create.mock.calls[0][0].cancel_url).not.toContain("/subscribe/17");
  });
  it("mounts the third URL, /subscription-success, on the existing page without replacing other subscription routes", () => {
    const app = readFileSync(new URL("../../client/src/App.tsx", import.meta.url), "utf8");
    expect(app).toContain('import SubscriptionSuccess from "./pages/SubscriptionSuccess";');
    expect(app).toMatch(/<Route path=\{?"\/subscription-success"\}? component=\{SubscriptionSuccess\} \/>/);
    expect(app).toContain('<Route path={"/subscribe/:creatorId"} component={FanSubscribe} />');
    expect(app).toContain('path="/subscription/success"');
  });
  it("preserves the subscription amount, interval, mode and payout metadata", async () => {
    await caller().createCheckoutSession({ tierId: tier.id });
    const request = mocks.create.mock.calls[0][0];
    expect(request).toMatchObject({ mode: "subscription", payment_method_types: ["card"], line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: 1099, recurring: { interval: "month" }, product_data: { name: tier.name, description: tier.description } } }] });
    expect(request.metadata).toMatchObject({ tierId: "17", creatorId: "42", fanId: "7" });
    expect(request.metadata.payoutRule).toBeTruthy();
    expect(request.subscription_data).toEqual({ metadata: request.metadata });
  });
});

describe("read-only account-owned Stripe confirmation", () => {
  it("confirms only a completed, paid subscription for the signed-in fan", async () => {
    await expect(caller().getCheckoutSessionStatus({ sessionId: "cs_test_owned" })).resolves.toEqual({ paymentConfirmed: true, creatorId: 42 });
    expect(mocks.retrieve).toHaveBeenCalledTimes(1);
    expect(mocks.retrieve).toHaveBeenCalledWith("cs_test_owned");
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.select).not.toHaveBeenCalled();
  });
  it.each([
    { status: "open", payment_status: "unpaid" },
    { status: "expired", payment_status: "unpaid" },
    { status: "complete", payment_status: "unpaid" },
    { status: "open", payment_status: "paid" },
    { status: "complete", payment_status: "no_payment_required" },
  ])("does not confirm incomplete or unpaid checkout: %j", async fields => {
    mocks.retrieve.mockResolvedValue({ ...paidSession, ...fields });
    await expect(caller().getCheckoutSessionStatus({ sessionId: "cs_test_owned" })).resolves.toEqual({ paymentConfirmed: false, creatorId: 42 });
  });
  it("does not disclose another fan's session", async () => {
    await expect(caller(8).getCheckoutSessionStatus({ sessionId: "cs_test_owned" })).rejects.toMatchObject({ code: "NOT_FOUND", message: "Checkout not found for your account." });
  });
  it("rejects anonymous confirmation before contacting Stripe", async () => {
    await expect(caller(null).getCheckoutSessionStatus({ sessionId: "cs_test_owned" })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    expect(mocks.retrieve).not.toHaveBeenCalled();
  });
  it.each([
    { ...paidSession, mode: "payment" },
    { ...paidSession, metadata: null },
    { ...paidSession, metadata: { ...paidSession.metadata, creatorId: "invalid" } },
    { ...paidSession, metadata: { ...paidSession.metadata, tierId: "0" } },
  ])("rejects unrelated or malformed subscription metadata", async session => {
    mocks.retrieve.mockResolvedValue(session);
    await expect(caller().getCheckoutSessionStatus({ sessionId: "cs_test_owned" })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
  it.each(["", "arbitrary-value", "https://synthetic.invalid", "cs_test_" + "a".repeat(256)])("rejects invalid session IDs before contacting Stripe: %s", async sessionId => {
    await expect(caller().getCheckoutSessionStatus({ sessionId })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(mocks.retrieve).not.toHaveBeenCalled();
  });
  it("does not expose provider errors or manufacture a confirmation", async () => {
    mocks.retrieve.mockRejectedValue(new Error("PRIVATE_PROVIDER_DETAIL"));
    await expect(caller().getCheckoutSessionStatus({ sessionId: "cs_test_owned" })).rejects.toMatchObject({ code: "INTERNAL_SERVER_ERROR", message: "Payment could not be verified. Please try again later." });
    expect(mocks.create).not.toHaveBeenCalled();
  });
});

describe("existing confirmation page", () => {
  it("reads session_id and sends it to the read-only confirmation query", () => {
    page("?session_id=cs_test_owned");
    expect(mocks.query).toHaveBeenCalledWith({ sessionId: "cs_test_owned" }, { enabled: true, retry: false, refetchOnWindowFocus: false });
  });
  it("does not query or claim success when session_id is missing", () => {
    const html = page("");
    expect(mocks.query).toHaveBeenCalledWith({ sessionId: "" }, { enabled: false, retry: false, refetchOnWindowFocus: false });
    expect(html).toContain("Missing checkout details");
    expect(html).not.toContain("Subscription Confirmed");
  });
  it("does not claim payment while verification is loading", () => {
    expect(page("?session_id=cs_test_owned", { isLoading: true })).toContain("Checking your payment");
  });
  it("does not claim payment when verification fails", () => {
    const html = page("?session_id=cs_test_owned", { isError: true });
    expect(html).toContain("Payment could not be verified");
    expect(html).toContain("Do not pay again");
  });
  it("does not mistake a redirect or unpaid session for confirmation", () => {
    expect(page("?session_id=cs_test_owned", { data: { paymentConfirmed: false, creatorId: 42 } })).toContain("Payment not confirmed");
  });
  it("shows real payment confirmation only after verification, without promising active benefits", () => {
    const html = page("?session_id=cs_test_owned", { data: { paymentConfirmed: true, creatorId: 42 } });
    expect(html).toContain("Payment confirmed");
    expect(html).toContain("does not confirm that subscription benefits are active");
    expect(html).not.toContain("Your account benefits are now active");
  });
});
