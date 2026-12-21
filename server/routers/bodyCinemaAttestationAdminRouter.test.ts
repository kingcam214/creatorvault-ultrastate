import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
const stub = vi.hoisted(() => ({
  listUncovered: vi.fn(), preview: vi.fn(), grant: vi.fn(), revoke: vi.fn(),
}));
vi.mock("../services/bodyCinemaCreatorAttestationService", () => ({
  AttestationError: class extends Error { constructor(public code: string) { super(code); } },
  getBodyCinemaCreatorAttestationService: async () => stub,
}));
import { bodyCinemaAttestationAdminRouter } from "./bodyCinemaAttestationAdminRouter";
const context = (id: number, role: string) => ({ user: { id, role } } as any);
beforeEach(() => { vi.clearAllMocks(); stub.listUncovered.mockResolvedValue({ total: 0, offset: 0, limit: 1, creators: [] }); stub.preview.mockResolvedValue({ creators: [{ id: 2, email: null }], previewDigest: "a".repeat(64) }); stub.grant.mockResolvedValue({ granted: 1 }); stub.revoke.mockResolvedValue({ revoked: true }); });
describe("attestation admin tRPC", () => {
  it("rejects unauthenticated and non-admin requests before service use", async () => {
    await expect(bodyCinemaAttestationAdminRouter.createCaller({ user: null } as any).preview({ tokens: ["2"] })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(bodyCinemaAttestationAdminRouter.createCaller(context(7, "creator")).preview({ tokens: ["2"] })).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(stub.preview).not.toHaveBeenCalled();
  });
  it("passes only the authenticated session actor to all operations", async () => {
    const caller = bodyCinemaAttestationAdminRouter.createCaller(context(9, "admin"));
    await caller.uncovered({ offset: 0, limit: 1 });
    await caller.preview({ tokens: ["2"], actorId: 1, role: "king" } as any);
    await caller.grant({ tokens: ["2"], previewDigest: "a".repeat(64), confirmed: true });
    await caller.revoke({ creatorId: 2 });
    expect(stub.listUncovered).toHaveBeenCalledWith(9, 0, 1);
    expect(stub.preview).toHaveBeenCalledWith(9, ["2"]);
    expect(stub.grant).toHaveBeenCalledWith(9, ["2"], "a".repeat(64), true);
    expect(stub.revoke).toHaveBeenCalledWith(9, 2);
  });
  it("requires explicit confirmation", async () => {
    const caller = bodyCinemaAttestationAdminRouter.createCaller(context(1, "king"));
    await expect(caller.grant({ tokens: ["2"], previewDigest: "a".repeat(64), confirmed: false } as any)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(stub.grant).not.toHaveBeenCalled();
  });
  it("accepts the script's superjson HTTP envelope and returns the expected envelope", async () => {
    const url = "http://localhost/api/trpc/preview";
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ json: { tokens: ["2"] } }) });
    const response = await fetchRequestHandler({ endpoint: "/api/trpc", req: request, router: bodyCinemaAttestationAdminRouter, createContext: () => context(9, "admin") });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ result: { data: { json: { creators: [{ id: 2 }], previewDigest: "a".repeat(64) } } } });
  });
});
