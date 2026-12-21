import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ spawn: vi.fn(), mkdirSync: vi.fn(), writeFileSync: vi.fn(), copyFileSync: vi.fn() }));
vi.mock("fs", () => ({
  existsSync: vi.fn(() => false), mkdirSync: mocks.mkdirSync,
  writeFileSync: mocks.writeFileSync, copyFileSync: mocks.copyFileSync,
}));
vi.mock("child_process", () => ({ spawn: mocks.spawn, execSync: vi.fn() }));
import { startRender } from "./realRenderEngine";

describe("legacy real-render worker server guard", () => {
  it("fails a queued job after revocation before any source access or renderer spawn", async () => {
    let unblock!: () => void;
    const waiting = new Promise<void>(resolve => { unblock = resolve; });
    let active = true;
    const job = startRender({ clips: [{ src: "https://example.invalid/source.mp4", type: "video" }] }, async () => {
      await waiting;
      if (!active) throw new Error("revoked");
    });
    expect(job.status).toBe("queued");
    active = false;
    unblock();
    await vi.waitFor(() => expect(job.status).toBe("failed"));
    expect(job.error).toBe("revoked");
    expect(mocks.spawn).not.toHaveBeenCalled();
    expect(mocks.copyFileSync).not.toHaveBeenCalled();
  });
});
