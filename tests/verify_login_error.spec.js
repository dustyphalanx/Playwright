const { test, expect } = require('@playwright/test');

test("Verify login error message",async function ({ page }){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin",{delay: 500})
    
    await page.locator("input[name='password']").type("admin123banana",{delay: 500})
    
    await page.locator("//button[@type='submit']").click()

    await expect(page.getByText("Invalid credentials")).toBeVisible();

    const errorMessage = await page.getByText("Invalid credentials").textContent();

    console.log("Error message is " +errorMessage);

    expect(errorMessage.includes("Invalid")).toBeTruthy();

    expect(errorMessage==="Invalid credentials").toBeTruthy();

    await page.waitForTimeout(5000)

    await page.screenshot({ path: 'login_error.png' });
})