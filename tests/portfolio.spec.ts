import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
test.beforeAll(async () => {
  await fs.mkdir("reports/screenshots", { recursive: true });
});
test("WebGL context loss keeps the portfolio usable", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".scene-globe canvas")).toBeVisible();
  await page.locator(".scene-globe canvas").evaluate((element) => {
    const context = (element as HTMLCanvasElement).getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  });
  await expect(page.locator(".scene-globe")).toHaveAttribute(
    "data-renderer",
    "fallback",
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".scene-globe svg")).toBeVisible();
});
test("responsive layouts, WebGL and reduced-motion screenshots", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [label, width, height] of [
    ["desktop", 1440, 1000],
    ["tablet", 768, 1024],
    ["mobile", 375, 812],
    ["small", 320, 760],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.waitForTimeout(2200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `reports/screenshots/${label}.png`,
      fullPage: true,
    });
    if (label === "desktop") {
      await page.screenshot({ path: "reports/screenshots/hero-desktop.png" });
      await fs.writeFile(
        "reports/renderers.json",
        JSON.stringify(
          await page.locator(".scene").evaluateAll((nodes) =>
            nodes.map((n) => ({
              scene: n.className,
              renderer: n.getAttribute("data-renderer"),
              canvas: !!n.querySelector("canvas"),
            })),
          ),
          null,
          2,
        ),
      );
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".scene-globe")).toHaveAttribute(
      "data-renderer",
      "fallback",
    );
    await page.screenshot({
      path: `reports/screenshots/${label}-fallback.png`,
      fullPage: true,
    });
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
  expect(errors).toEqual([]);
});
test("language, filtering, project routes, terminal, CTF, theme", async ({
  page,
}) => {
  await page.goto("/?fallback=1");
  await page
    .getByRole("button", { name: "Filter by skill: Wazuh", exact: true })
    .click();
  await expect(page.locator(".project")).toHaveCount(1);
  await expect(page.locator(".project h3")).toHaveText("Blue Team Lab");
  await page.getByRole("link", { name: "Read project" }).click();
  await expect(
    page.getByRole("heading", { name: "Blue Team Lab" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Result", exact: true }),
  ).toBeVisible();
  await page.goto("/?fallback=1");
  await page.getByRole("button", { name: /Command palette/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByLabel("Type a command").fill("whoami");
  await page.getByLabel("Type a command").press("Enter");
  await expect(page.locator("dialog [role=status]")).toContainText(
    "Saif Eddine Harbaoui",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Toggle light / dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.screenshot({
    path: "reports/screenshots/light-desktop.png",
    fullPage: true,
  });
  await page.locator("summary").click();
  await page.getByLabel("Your decoded answer").fill("Hello, Saif");
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(
    page.getByRole("link", { name: "Nice. Let's talk." }),
  ).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Bravo !" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "FR — Français", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "étudiant",
  );
  await page.goto("/projects/lastvault?lang=fr");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { name: "Résultat" })).toBeVisible();
});
test("WCAG AA automated audit, dark/light and mobile French", async ({
  page,
}) => {
  const reports = [];
  for (const [path, theme, width] of [
    ["/?fallback=1", "dark", 1440],
    ["/?fallback=1", "light", 1440],
    ["/fr?fallback=1", "dark", 390],
  ] as const) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(path);
    await page.evaluate((t) => {
      document.documentElement.dataset.theme = t;
    }, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    reports.push({ path, theme, violations: results.violations });
  }
  await fs.writeFile(
    "reports/accessibility.json",
    JSON.stringify(reports, null, 2),
  );
  expect(reports.flatMap((r) => r.violations)).toEqual([]);
});
test("CSP, SEO, assets and real contact failure states", async ({
  page,
  request,
}) => {
  const response = await page.goto("/");
  expect(response?.headers()["content-security-policy"]).toContain("'nonce-");
  expect(response?.headers()["content-security-policy"]).not.toContain(
    "unsafe-eval",
  );
  expect(response?.headers()["x-frame-options"]).toBe("DENY");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://saif-port2026.vercel.app",
  );
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
    "/.well-known/security.txt",
    "/cv.pdf",
    "/certificates/icca.pdf",
    "/certificates/icip.png",
  ])
    expect((await request.get(path)).status()).toBe(200);
  const headers = { origin: "https://saif-port2026.vercel.app" };
  expect(
    (
      await request.post("/api/contact", {
        data: {},
        headers: { origin: "https://evil.example" },
      })
    ).status(),
  ).toBe(403);
  expect(
    (await request.post("/api/contact", { data: {}, headers })).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/contact", { data: { website: "bot" }, headers })
    ).status(),
  ).toBe(200);
  expect(
    (
      await request.post("/api/contact", {
        data: {
          name: "Test",
          email: "invalid",
          message: "Test message long enough",
        },
        headers,
      })
    ).status(),
  ).toBe(400);
  expect(
    (
      await request.post("/api/contact", {
        data: {
          name: "Test",
          email: "test@example.com",
          message: "Test message long enough",
        },
        headers,
      })
    ).status(),
  ).toBe(503);
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: '{"error":"not_configured"}',
    }),
  );
  await page.getByLabel("Name", { exact: true }).fill("Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page
    .getByLabel("Message", { exact: true })
    .fill("Test message long enough");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.locator(".contact-form [role=status]")).toContainText(
    "could not be sent",
  );
});
