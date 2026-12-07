import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const locale of ["en", "fr"]) {
  test(`challenge celebration ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(locale === "fr" ? "/fr" : "/");
    await page.locator(".ctf summary").click();
    const answer = page.locator("#answer");
    const submit = page.locator(".ctf button");
    await answer.fill("incorrect");
    await submit.click();
    const dialog = page.getByRole("dialog", { name: "Bravo !" });
    await expect(dialog).not.toBeVisible();
    await answer.fill("Hello, Saif");
    await submit.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button").last()).toBeFocused();
    expect(
      (await new AxeBuilder({ page }).include(".challenge-success").analyze())
        .violations,
    ).toEqual([]);
    await page.screenshot({
      path: `reports/screenshots/challenge-${locale}.png`,
    });
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(submit).toBeFocused();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await submit.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".success-confetti")).toBeHidden();
    await dialog.getByRole("button").last().click();
    await expect(dialog).not.toBeVisible();
    await expect(submit).toBeFocused();
  });
}
