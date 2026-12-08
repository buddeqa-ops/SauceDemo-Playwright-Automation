import { test, expect } from '../fixtures/testfixtures.js';
import { users } from '../test-data/users.js';



test.describe('Cart Tests', () => {
  test.beforeEach(async ({ cartPage,loginPage, page }) => {
   await loginPage.navigateToLoginPage();
await loginPage.login(users.validUser.username, users.validUser.password);
  
  });


test('Verify user can add a product to the shopping cart', async ({ cartPage, loginPage, page }) => {
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack')
   await page.locator('#checkout').click();
   await expect(page).toHaveURL(/checkout-step-one.html/);
   await page.locator('#first-name').fill('Joey');
   await page.locator('#last-name').fill('kim');
   await page.locator('#postal-code').fill('78641');
   await page.locator('#continue').click();
await expect(page).toHaveURL(/checkout-step-two.html/);
await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');
const itemTotalText = await page.locator('.summary_subtotal_label').textContent();

        // Get tax
const taxText = await page.locator('.summary_tax_label').textContent();

// Get displayed total
const totalText = await page.locator('.summary_total_label').textContent();

// Convert text into numbers
const itemTotal = Number(itemTotalText?.replace('Item total: $', ''));

const tax = Number(taxText?.replace('Tax: $', ''));

const actualTotal = Number(totalText?.replace('Total: $', ''));

// Calculate expected total
const expectedTotal = itemTotal + tax;

// Verify total
expect(actualTotal).toBe(expectedTotal);
 // Finish checkout
    await page.locator('#finish').click();

    // Verify order confirmation
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

    await expect(page).toHaveURL(/checkout-complete.html/);

});

// 	Verify checkout with missing information

test('Verify checkout with missing information first name', async ({ cartPage, loginPage, page }) =>
{
    await expect(page).toHaveURL(/inventory.html/);
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.inventory_item_name').first())
    .toHaveText('Sauce Labs Backpack');
   await page.locator('#checkout').click();
   await expect(page).toHaveURL(/checkout-step-one.html/);
   await page.locator('#first-name').fill('');
   await page.locator('#last-name').fill('K');
   await page.locator('#postal-code').fill('78641');
   await page.locator('#continue').click();
await expect(page.locator('[data-test="error"]'))
        .toBeVisible();
});


test('Verify checkout with missing information postal code', async ({ cartPage, loginPage, page }) =>
{


    await expect(page).toHaveURL(/inventory.html/);
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.inventory_item_name').first())
    .toHaveText('Sauce Labs Backpack');
   await page.locator('#checkout').click();
   await expect(page).toHaveURL(/checkout-step-one.html/);
   await page.locator('#first-name').fill('Joe');
   await page.locator('#last-name').fill('K');
   await page.locator('#postal-code').fill('');
   await page.locator('#continue').click();
await expect(page.locator('[data-test="error"]'))
        .toBeVisible();
});
});
