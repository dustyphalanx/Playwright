const { test, expect } = require('@playwright/test');

test("Valid login",async function ({ page }){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin",{delay: 500})
    
    await page.locator("input[name='password']").type("admin123",{delay: 500})
    //await page.getByPlaceholder("Password").fill("admin123")
    
    await page.locator("//button[@type='submit']").click()

   //await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
   await expect(page).toHaveURL(/dashboard/);
   await page.waitForTimeout(5000)
   await page.screenshot({ path: 'dashboard.png' });
   await page.getByAltText("profile picture").first().click();
   await page.getByText("Logout").click();
   await expect(page).toHaveURL(/login/);
   await page.waitForTimeout(5000)
  //await page.close();
  

})