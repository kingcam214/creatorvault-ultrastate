import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { router } from "../_core/trpc";
import type { TrpcContext } from "../_core/context";
import { bodyCinemaAttestationRouter } from "./bodyCinemaAttestationRouter";

const service = vi.hoisted(() => ({ factory: vi.fn(), listUncovered: vi.fn() }));
vi.mock("../services/bodyCinemaCreatorAttestationService", async importOriginal => ({
  ...await importOriginal<typeof import("../services/bodyCinemaCreatorAttestationService")>(),
  getBodyCinemaCreatorAttestationService: service.factory,
}));
const root = router({ bodyCinema: router({ attestationAdmin: bodyCinemaAttestationRouter }) });
async function request(role: string | null, input: unknown = { offset: 0, limit: 1 }) {
  const req = new Request("https://synthetic.invalid/api/trpc/bodyCinema.attestationAdmin.uncovered?input=" + encodeURIComponent(JSON.stringify({ json: input })));
  return fetchRequestHandler({ endpoint: "/api/trpc", req, router: root, createContext: () => ({
    user: role ? { id: role === "creator" ? 20 : 6, role } : null,
  } as unknown as TrpcContext) });
}
beforeEach(() => {
  vi.clearAllMocks();
  service.factory.mockResolvedValue({ listUncovered: service.listUncovered });
  service.listUncovered.mockResolvedValue({ total: 1, offset: 0, limit: 1, creators: [{ id: 2, email: null }] });
});
describe("Body Cinema owner-only attestation HTTP route", () => {
  it("exists and returns 401 before opening the database for anonymous users", async () => {
    expect((await request(null)).status).toBe(401);
    expect(service.factory).not.toHaveBeenCalled();
  });
  it("returns 403 for ordinary creators without invoking the service", async () => {
    expect((await request("creator")).status).toBe(403);
    expect(service.factory).not.toHaveBeenCalled();
  });
  it.each(["admin", "king"])("uses the real service boundary for an authenticated %s", async role => {
    const response = await request(role);
    expect(response.status).toBe(200);
    expect(service.listUncovered).toHaveBeenCalledWith(6, 0, 1);
    expect(await response.json()).toMatchObject({ result: { data: { json: { total: 1 } } } });
  });
  it("rejects invalid pagination without invoking the service", async () => {
    expect((await request("king", { offset: -1, limit: 101 })).status).toBe(400);
    expect(service.factory).not.toHaveBeenCalled();
  });
  it("never exposes raw database details", async () => {
    service.listUncovered.mockRejectedValueOnce(new Error("SECRET_DATABASE_DETAIL"));
    const response = await request("king");
    expect(response.status).toBe(500);
    expect(await response.text()).not.toContain("SECRET_DATABASE_DETAIL");
  });
});
