import { afterEach, describe, expect, it, vi } from "vitest";
import { buildBaoyuMinimaxPrompt } from "../src/prompts/postcard.prompts.js";
import {
  postcardExtractRequestSchema,
  postcardExtractResultSchema,
  postcardGenerateRequestSchema,
  sanitizeBannedVisualTriggers,
} from "../src/schemas/postcard.schema.js";
import {
  generatePostcardImage,
  isImageConfigured,
} from "../src/services/postcard.service.js";

describe("Postcard prompt builder & schemas", () => {
  it("builds 5D prompt for scene and minimal types with hex guard and <1480 length", () => {
    const minimalPrompt = buildBaoyuMinimaxPrompt({
      type: "minimal",
      focal_motifs_en: "A small ceramic teacup on a wooden sill with soft morning drizzle.",
      palette_en: "Background: Warm Off-White (#FAF8F0); Primary: Muted Sage (#6E8F7B)",
    });
    expect(minimalPrompt).toContain("minimal (single focal element with >=60% open whitespace)");
    expect(minimalPrompt).toContain("never draw any text, hex codes, or labels");

    const huge = "mist ".repeat(450);
    const clipped = buildBaoyuMinimaxPrompt({
      type: "scene",
      focal_motifs_en: huge,
      palette_en: "Background: Warm Off-White (#FAF8F0)",
    });
    expect(clipped.length).toBeLessThanOrEqual(1480);
  });

  it("validates extract & generate schemas and strips banned seal/calligraphy triggers", () => {
    const req = postcardExtractRequestSchema.parse({
      note: "今天和外婆在公园里看雨",
      mood: { phi: 315, r: 0.14, label: "平和" },
    });
    expect(req.note).toContain("看雨");

    const ext = postcardExtractResultSchema.parse({
      type: "scene",
      imagery_zh: ["细雨", "石阶"],
      focal_motifs_en: "Gentle drizzle over wet stone garden steps in soft morning light",
      palette_key: "watercolor_cool",
      palette_en: "Background: Warm Off-White (#FAF8F0); Primary: Slate Teal (#5B8A8A)",
      mood_phrase_zh: "安静释然",
      redacted_items: ["人名"],
    });
    expect(ext.imagery_zh).toEqual(["细雨", "石阶"]);

    // generate strictly rejects unexpected note payloads
    expect(() =>
      postcardGenerateRequestSchema.parse({
        type: "scene",
        focal_motifs_en: "Soft rain on autumn leaves",
        palette_en: "Warm off-white (#FAF8F0)",
        note: "should not be sent",
      }),
    ).toThrow();

    const cleaned = sanitizeBannedVisualTriggers("A serene garden calligraphy seal 印章 国画 with bamboo mist");
    expect(cleaned).not.toMatch(/calligraphy|seal|印章|国画/i);
    expect(cleaned).toContain("serene garden");
  });
});

describe("generatePostcardImage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("throws 503 image_unavailable when provider is unconfigured", async () => {
    expect(
      isImageConfigured({
        IMAGE_PROVIDER: "minimax",
        IMAGE_BASE_URL: "https://api.minimaxi.com/v1",
        IMAGE_API_KEY: undefined,
        IMAGE_MODEL: "MiniMax-H3-Image",
        IMAGE_AREA: "1K",
      }),
    ).toBe(false);

    await expect(
      generatePostcardImage(
        {
          type: "scene",
          focal_motifs_en: "Soft rain over stone courtyard and osmanthus tree",
          palette_en: "Warm Off-White (#FAF8F0), Sage (#6B8E78)",
        },
        {
          IMAGE_PROVIDER: "disabled",
          IMAGE_BASE_URL: "https://api.minimaxi.com/v1",
          IMAGE_API_KEY: "test-key",
          IMAGE_MODEL: "MiniMax-H3-Image",
          IMAGE_AREA: "1K",
        },
      ),
    ).rejects.toMatchObject({ statusCode: 503, code: "image_unavailable" });
  });

  it("dispatches MiniMax-H3-Image to /images/generations and returns Base64 data URL", async () => {
    const fakeBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x01, 0x02]);
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ data: [{ url: "https://cdn.minimaxi.com/mock/h3.jpg" }] }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(fakeBytes, {
          status: 200,
          headers: { "content-type": "image/jpeg" },
        }),
      );
    vi.stubGlobal("fetch", fetchMock);

    const out = await generatePostcardImage(
      {
        type: "minimal",
        focal_motifs_en: "Quiet warm teacup by a misty window sill",
        palette_en: "Background: Warm Off-White (#FAF8F0); Primary: Slate Teal (#5B8A8A)",
      },
      {
        IMAGE_PROVIDER: "minimax",
        IMAGE_BASE_URL: "https://api.minimaxi.com/v1",
        IMAGE_API_KEY: "mock-key",
        IMAGE_MODEL: "MiniMax-H3-Image",
        IMAGE_AREA: "1K",
      },
    );

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const firstCall = fetchMock.mock.calls[0];
    expect(firstCall?.[0]).toBe("https://api.minimaxi.com/v1/images/generations");
    const body = JSON.parse(String(firstCall?.[1]?.body ?? "{}"));
    expect(body.model).toBe("MiniMax-H3-Image");
    expect(body.area).toBe("1K");
    expect(out.model).toBe("MiniMax-H3-Image");
    expect(out.imageDataUrl).toBe(
      `data:image/jpeg;base64,${Buffer.from(fakeBytes).toString("base64")}`,
    );

    const fbFetch = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: { message: "bad gateway" } }), { status: 502 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ data: [{ url: "https://cdn.minimaxi.com/mock/fb.jpg" }] }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(fakeBytes, { status: 200, headers: { "content-type": "image/jpeg" } }),
      );
    vi.stubGlobal("fetch", fbFetch);

    const fbOut = await generatePostcardImage(
      {
        type: "minimal",
        focal_motifs_en: "Quiet warm teacup by a misty window sill",
        palette_en: "Background: Warm Off-White (#FAF8F0); Primary: Slate Teal (#5B8A8A)",
      },
      {
        IMAGE_PROVIDER: "minimax",
        IMAGE_BASE_URL: "https://maas-api.antdigital.com/v1",
        IMAGE_API_KEY: "primary-key",
        IMAGE_MODEL: "minimax-h3-image-highspeed",
        IMAGE_AREA: "1K",
        IMAGE_FALLBACK_BASE_URL: "https://api.minimaxi.com/v1",
        IMAGE_FALLBACK_API_KEY: "fallback-key",
        IMAGE_FALLBACK_MODEL: "MiniMax-H3-Image",
      },
    );
    expect(fbFetch).toHaveBeenCalledTimes(3);
    expect(fbFetch.mock.calls[0]?.[0]).toBe("https://maas-api.antdigital.com/v1/images/generations");
    expect(JSON.parse(String(fbFetch.mock.calls[0]?.[1]?.body ?? "{}")).model).toBe("minimax-h3-image-highspeed");
    expect(fbFetch.mock.calls[1]?.[0]).toBe("https://api.minimaxi.com/v1/images/generations");
    expect(JSON.parse(String(fbFetch.mock.calls[1]?.[1]?.body ?? "{}")).model).toBe("MiniMax-H3-Image");
    expect(fbOut.model).toBe("MiniMax-H3-Image");
    expect(fbOut.imageDataUrl).toBe(
      `data:image/jpeg;base64,${Buffer.from(fakeBytes).toString("base64")}`,
    );
  });

  it("dispatches image-01 to /image_generation and validates base_resp.status_code", async () => {
    const fakeBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            base_resp: { status_code: 0, status_msg: "success" },
            data: { image_urls: ["https://cdn.minimaxi.com/mock/img01.png"] },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(fakeBytes, {
          status: 200,
          headers: { "content-type": "image/png" },
        }),
      );
    vi.stubGlobal("fetch", fetchMock);

    const out = await generatePostcardImage(
      {
        type: "scene",
        focal_motifs_en: "Soft rain mist drifting over pond ripples",
        palette_en: "Background: Warm Off-White (#FAF8F0); Primary: Muted Sage (#6A8E7F)",
      },
      {
        IMAGE_PROVIDER: "minimax",
        IMAGE_BASE_URL: "https://api.minimaxi.com/v1",
        IMAGE_API_KEY: "mock-key",
        IMAGE_MODEL: "image-01",
        IMAGE_AREA: "1K",
      },
    );

    const firstCall = fetchMock.mock.calls[0];
    expect(firstCall?.[0]).toBe("https://api.minimaxi.com/v1/image_generation");
    const body = JSON.parse(String(firstCall?.[1]?.body ?? "{}"));
    expect(body.model).toBe("image-01");
    expect(body.prompt_optimizer).toBe(false);
    expect(out.imageDataUrl).toBe(
      `data:image/png;base64,${Buffer.from(fakeBytes).toString("base64")}`,
    );
  });
});
