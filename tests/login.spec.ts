

import { test, expect } from '../fixtures/testfixtures.js';
import { users } from '../test-data/users.js';

test.describe('Login Tests', () => {   

   test.beforeEach(async ({ loginPage }) => {
     
      await loginPage.navigateToLoginPage();
   });

   test('Verify successful login', async ({ loginPage, page }) => {
      await loginPage.login(users.validUser.username, users.validUser.password);
      await expect(page).toHaveURL(/inventory.html/);
      await expect(page.locator('.title')).toHaveText('Products');
   });
test('Verify login with invalid credentials', async ({ loginPage, page }) => {
      await loginPage.login(users.invalidUser.username, users.invalidUser.password);
      await expect(page.locator('[data-test="error"]')).toBeVisible();
   });

   test('Verify error message for empty username/password', async ({ loginPage, page }) => {
      await loginPage.login('', users.invalidUser.password);
      await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');
   });


// test('verify successful login', async ({ page }) => {

// await page.goto('https://www.saucedemo.com/');

// await page.locator('#user-name').fill('standard_user');

// await page.locator('#password').fill('secret_sauce');

// await page.locator('#login-button').click();

// await expect(page).toHaveURL(/inventory.html/);

// await expect(page.locator('.title')).toHaveText('Products')

// });

// //	Verify login with invalid credentials

// test('Verify login with invalid credentials', async ({ page }) => {
//   const username = 'standard_user';
//   const password = 'secret_sauce1';
// await page.goto('https://www.saucedemo.com/');
//   await page.locator('#user-name').fill(username);
//   await page.locator('#password').fill(password);
//   await page.locator('#login-button').click();
//   await expect(page.locator('[data-test="error"]'))
//         .toBeVisible();
// });


// test('Verify error message for empty username/password', async ({ page }) => {

// await page.goto('https://www.saucedemo.com/');
//   await page.locator('#user-name').fill('');
//   await page.locator('#password').fill('secret_sauce1');
//   await page.locator('#login-button').click();
//   await expect(page.locator('[data-test="error"]'))
   
//   .toHaveText('Epic sadface: Username is required');
});