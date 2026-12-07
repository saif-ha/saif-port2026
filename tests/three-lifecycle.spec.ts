import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { gzipSync } from "node:zlib";

test("poster survives slow 3D loading; offscreen and hidden tabs release the canvas", async ({
  page,
}) => {
  await page.route("**/*.js", async (route) => {
    const url = route.request().url();
    // Delay every JavaScript file: SSR content and poster must remain useful.
    if (url.includes("/_next/"))
      await new Promise((resolve) => setTimeout(resolve, 600));
    await route.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  await expect(page.locator(".scene-poster").first()).toBeVisible();
  await expect(page.locator(".scene-globe")).toHaveAttribute(
    "data-renderer",
    "webgl",
    { timeout: 15000 },
  );
  await expect(page.locator("canvas")).toHaveCount(1);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.locator("#home").scrollIntoViewIfNeeded();
  await expect(page.locator(".scene-globe")).toHaveAttribute(
    "data-renderer",
    "webgl",
  );
  // Deterministic test of the browser visibility signal, not a device benchmark.
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => "hidden",
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".scene-poster").first()).toBeVisible();
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      get: () => "visible",
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.locator(".scene-globe")).toHaveAttribute(
    "data-renderer",
    "webgl",
  );
});

test("4x CPU, repeated navigation and deferred bundle measurements", async ({
  page,
  context,
}) => {
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const requests = new Set<string>();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (request.url().includes("/_next/") && request.url().includes(".js"))
      requests.add(request.url());
  });
  await page.goto("/?fallback=1");
  await page.waitForTimeout(1600);
  const initial = new Set(requests);
  await page.goto("/");
  await expect(page.locator(".scene-globe")).toHaveAttribute(
    "data-renderer",
    "webgl",
    { timeout: 20000 },
  );
  await page.getByRole("button", { name: /Command palette/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  let deferredGzipBytes = 0;
  for (const url of requests) {
    if (!initial.has(url)) {
      const response = await page.request.get(url);
      deferredGzipBytes += gzipSync(await response.body()).length;
    }
  }
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  const heap: number[] = [];
  for (let i = 0; i < 5; i++) {
    await page.locator(".project-link").first().click();
    await expect(
      page.getByRole("heading", { name: "Mini-SIEM / SOC", exact: true }),
    ).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.getByRole("link", { name: /Back to portfolio/ }).click();
    await page.locator("#home").scrollIntoViewIfNeeded();
    await expect(page.locator(".scene-globe")).toHaveAttribute(
      "data-renderer",
      "webgl",
      { timeout: 15000 },
    );
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.waitForTimeout(700);
    await cdp.send("HeapProfiler.collectGarbage");
    heap.push((await cdp.send("Runtime.getHeapUsage")).usedSize);
  }
  await fs.mkdir("reports", { recursive: true });
  await fs.writeFile(
    "reports/three-lifecycle.json",
    JSON.stringify(
      {
        cpuThrottle: 4,
        interactive: true,
        navigationCycles: 5,
        postUnmountHeapBytes: heap,
        heapGrowthBytes: heap.at(-1)! - heap[0],
        deferredGzipBytes,
        consoleErrors: errors,
        note: "Chromium software renderer; not a physical-device FPS benchmark or exhaustive leak proof.",
      },
      null,
      2,
    ),
  );
  expect(errors).toEqual([]);
  expect(heap.at(-1)! - heap[0]).toBeLessThan(12 * 1024 * 1024);
});
