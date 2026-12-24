import { resolveAdvertisedEndpointPairingUrl } from "@t3tools/client-runtime/environment-access";
import type { AdvertisedEndpoint } from "@t3tools/contracts/remoteAccess";
import { describe, expect, it } from "vite-plus/test";

describe("VibeBoss pairing URLs", () => {
  it.each(["http://192.168.1.44:3773", "https://host.tailnet.example.ts.net:3773"])(
    "keeps the pairing credential on the advertised backend %s",
    (httpBaseUrl) => {
      const endpoint = {
        httpBaseUrl,
        compatibility: { hostedHttpsApp: "compatible" },
      } as AdvertisedEndpoint;
      const link = new URL(
        resolveAdvertisedEndpointPairingUrl(endpoint, "PAIRCODE", "https://hosted.example"),
      );
      expect(link.origin).toBe(httpBaseUrl);
      expect(link.pathname).toBe("/pair");
      expect(link.href).toContain("PAIRCODE");
      expect(link.searchParams.has("host")).toBe(false);
    },
  );
});
