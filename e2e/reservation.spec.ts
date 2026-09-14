import { expect, test } from "@playwright/test";

// Runs against the in-app Firestore stub (VITE_USE_RESERVATION_STUB, set in
// playwright.config.ts) since no live Firebase project is configured here.
test("books a table end to end", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Tomlin's", level: 1 }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Reserve a table" }).click();
  await expect(
    page.getByRole("heading", { name: /how many of you/i }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Increase party size" }).click();
  await page.getByRole("button", { name: "Continue" }).click();

  const date = nextOpenDate();
  await page.getByLabel("Date").fill(date);
  await page.getByLabel("Time").fill("18:30");
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByLabel("Name").fill("Jordan Blake");
  await page.getByLabel("Email").fill("jordan@example.com");
  await page.getByLabel("Phone").fill("2035550142");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByText("3 guests")).toBeVisible();
  await page.getByRole("button", { name: "Confirm reservation" }).click();

  await expect(page.getByTestId("reservation-confirmed")).toBeVisible();
  await expect(page.getByText(/you're booked in/i)).toBeVisible();
});

function nextOpenDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() === 1) {
    date.setDate(date.getDate() + 1);
  }
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}
