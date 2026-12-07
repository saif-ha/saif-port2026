import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Tunisian Arabic: RTL, navigation, projects and challenge", async ({
  page,
  request,
}) => {
  const response = await request.get("/ar");
  expect(await response.text()).toMatch(/<html[^>]*lang="ar-TN"[^>]*dir="rtl"/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("h1")).toContainText("الأمن السيبراني");
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `reports/screenshots/tunisian-${width}.png`,
      fullPage: true,
    });
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.locator(".ctf summary").click();
  await page.locator("#answer").fill("Hello, Saif");
  await page.locator(".ctf button").click();
  const dialog = page.getByRole("dialog", { name: "يعطيك الصحّة!" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator('a[href="/projects/mini-siem?lang=ar"]').click();
  await expect(
    page.getByRole("heading", { name: "كيفاش خدمت عليه" }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.getByRole("link", { name: /ارجع للبورتفوليو/ }).click();
  await page.getByRole("link", { name: "EN — English", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page
    .getByRole("link", { name: "تونسي — العربية التونسية", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});
