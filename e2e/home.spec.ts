import { expect, test } from "@playwright/test";

test("loads the home page", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /career update assistant/i })).toBeVisible();
  await expect(page.getByRole("button", { name: "Generate" })).toBeDisabled();
});
