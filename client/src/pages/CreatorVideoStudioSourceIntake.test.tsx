import React from "react";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import {
  CreatorSourceVideoIntake,
  directUploadResponseToMediaAsset,
  parseDirectVideoUploadResponse,
  trailerMakerSourcePath,
  uploadSourceVideo,
} from "@/components/CreatorSourceVideoIntake";

const savedSourceResponse = {
  url: "https://creatorvault.live/uploads/content-vault/source-asset-id/creator-source.mp4",
  filename: "creator-source.mp4",
  storageId: "storage-id",
  mediaAssetId: "source-asset-id",
  size: 123456,
  mime: "video/mp4",
  uploadReceipt: {
    id: "storage-id",
    mediaAssetId: "source-asset-id",
    sha256: "verified-sha256",
    verified: true,
    createdAt: "2026-10-03T00:00:00.000Z",
    codec: "h264",
    width: 1080,
    height: 1920,
    durationSec: 11.25,
  },
};

describe("Creator Video Studio source intake", () => {
  it("shows an ordinary-creator source-video intake without directing intake to KingCam", () => {
    const markup = renderToStaticMarkup(
      <CreatorSourceVideoIntake onSavedSource={() => undefined} />
    );
    expect(markup).toContain("Source video intake");
    expect(markup).toContain("Add a source video from your device");
    expect(markup).toContain('accept="video/*"');
    expect(markup).toContain("connected to Trailer Maker");
    expect(markup).not.toContain("KingCam Vault");
  });

  it("uses honest Body Cinema wording and disables upload while another step is busy", () => {
    const markup = renderToStaticMarkup(
      <CreatorSourceVideoIntake
        context="body-cinema"
        disabled
        onSavedSource={() => undefined}
      />
    );
    expect(markup).toContain(
      "Body Cinema checks the saved original before planning."
    );
    expect(markup).not.toContain("connected to Trailer Maker");
    expect(markup).toMatch(/<input[^>]*disabled/);
    expect(markup).toMatch(/<button[^>]*disabled/);
  });

  it("selects the exact returned mediaAssetId only after a verified saved-source response", () => {
    const response = parseDirectVideoUploadResponse(savedSourceResponse);
    const asset = directUploadResponseToMediaAsset(response);

    expect(asset).toMatchObject({
      id: "source-asset-id",
      publicUrl: savedSourceResponse.url,
      sourceType: "upload",
      status: "ready",
      duration: 11.25,
      width: 1080,
      height: 1920,
    });
  });

  it("rejects an upload response that cannot honestly mark a source as saved", () => {
    expect(() =>
      parseDirectVideoUploadResponse({
        ...savedSourceResponse,
        mediaAssetId: "",
      })
    ).toThrow("complete saved source record");

    expect(() =>
      parseDirectVideoUploadResponse({
        ...savedSourceResponse,
        uploadReceipt: {
          ...savedSourceResponse.uploadReceipt,
          verified: false,
        },
      })
    ).toThrow("could not verify");
  });

  it("posts only the chosen file to the existing upload route and rejects a failed or unverified response", async () => {
    const requests: FakeRequest[] = [];
    class FakeRequest {
      upload: {
        onprogress?: (event: {
          lengthComputable: boolean;
          loaded: number;
          total: number;
        }) => void;
      } = {};
      onload?: () => void;
      onerror?: () => void;
      status = 0;
      responseText = "";
      withCredentials = false;
      method = "";
      url = "";
      body?: FormData;
      constructor() {
        requests.push(this);
      }
      open(method: string, url: string) {
        this.method = method;
        this.url = url;
      }
      send(body: FormData) {
        this.body = body;
      }
      respond(status: number, payload: unknown) {
        this.status = status;
        this.responseText = JSON.stringify(payload);
        this.onload?.();
      }
    }
    vi.stubGlobal("XMLHttpRequest", FakeRequest);
    try {
      const file = new File(["synthetic"], "source.mp4", { type: "video/mp4" });
      const progress = vi.fn();
      const successful = uploadSourceVideo(file, progress);
      const first = requests[0];
      expect([first.method, first.url, first.withCredentials]).toEqual([
        "POST",
        "/api/video/upload/direct",
        true,
      ]);
      expect(first.body?.get("file")).toBe(file);
      first.upload.onprogress?.({
        lengthComputable: true,
        loaded: 1,
        total: 2,
      });
      expect(progress).toHaveBeenCalledWith(50);
      first.respond(200, savedSourceResponse);
      expect((await successful).mediaAssetId).toBe("source-asset-id");

      const failed = uploadSourceVideo(file, progress);
      requests[1].respond(500, { error: "Synthetic upload failed" });
      await expect(failed).rejects.toThrow("Synthetic upload failed");

      const unverified = uploadSourceVideo(file, progress);
      requests[2].respond(200, {
        ...savedSourceResponse,
        uploadReceipt: {
          ...savedSourceResponse.uploadReceipt,
          verified: false,
        },
      });
      await expect(unverified).rejects.toThrow("could not verify");
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("hands the exact selected source into Trailer Maker and keeps the existing draft persistence contract", () => {
    expect(trailerMakerSourcePath("source asset/id")).toBe(
      "/trailer-maker?sourceAssetId=source%20asset%2Fid"
    );

    const mediaAssetsPath = fileURLToPath(
      new URL("../../../server/routers/mediaAssets.ts", import.meta.url)
    );
    const mediaAssetsSource = readFileSync(mediaAssetsPath, "utf8");
    expect(mediaAssetsSource).toContain(
      "createTrailerProject: protectedProcedure"
    );
    expect(mediaAssetsSource).toContain("source_asset_id");
    expect(mediaAssetsSource).toContain("${primaryAssetId}");
    expect(mediaAssetsSource).toContain('${"draft"}');
    expect(mediaAssetsSource).toContain(
      "listTrailerProjects: protectedProcedure"
    );
  });
});
