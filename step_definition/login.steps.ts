
import { After, Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page, expect } from "@playwright/test";

let page: Page;
let browser: Browser | undefined;

Given('Open soure demo application', async function () {
    browser = await chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    page = await context.newPage();

    await page.goto(this.parameters.url);
});

After(async function () {
    await browser?.close();
    browser = undefined;
});


When('User enter valid username & password', async function () {
    await page.locator("#username").fill("student");
    await page.locator("#password").fill("Password123");
});


Then('verify home page after login', async function () {
    await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/");
    await expect(page.getByText("Logged In Successfully")).toBeVisible();
});

When('User enter invalid username', async function () {
    await page.locator("#username").fill("studentdd");
});

When('User enter invalid username {string}', async function (username: string) {
    await page.locator("#username").fill(username);
});

When('User enter invalid password', async function () {
    await page.locator("#password").fill("Password123111");
});

When('User enter invalid password {string}', async function (password: string) {
    await page.locator("#password").fill(password);
});

When('user click on the login button', async function () {
    await page.getByRole("button", { name: "Submit" }).click();
});

Then('verify error massage', async function () {
    await expect(page.locator("#error")).toHaveText("Your username is invalid!");
});


When('User enter valid username {string}', async function (username:string) {
    await page.locator("#username").fill(username);

});



When('User enter valid password {string}', async function (password:string) {
    await page.locator("#password").fill(password);
})
