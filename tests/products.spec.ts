import { test, expect } from '../fixtures/testfixtures.js';
import { users } from '../test-data/users.js';

test.describe('Products Tests', () => { 
   
    test.beforeEach(async ({ productsPage, loginPage, page }) => {
     
        await loginPage.navigateToLoginPage();
        await page.goto('https://www.saucedemo.com/');
    await loginPage.login(users.validUser.username, users.validUser.password);
      await expect(page).toHaveURL(/inventory.html/);
      await expect(page.locator('.title')).toHaveText('Products');
    });
  test('Verify successful login', async ({ productsPage, loginPage ,page }) => {
  await page.locator('.product_sort_container').selectOption('az');

    // Step 5: Get product names
const products = await page.locator('.inventory_item_name').allTextContents();

    // Step 6: Sort expected product names
    const sortedProducts = [...products].sort();

    // Step 7: Verify sorting
    expect(products).toEqual(sortedProducts);

});

test('Verify products are sorted Z to A', async ({ productsPage, loginPage, page }) => {
 await expect(page).toHaveURL(/inventory.html/);
    await page.locator('.product_sort_container').selectOption('za');

    const products = await page.locator('.inventory_item_name').allTextContents();
    const sortedProducts = [...products].sort().reverse();

    expect(products).toEqual(sortedProducts);

});

test('Verify data sorting by price high to low', async ({ page }) =>
{

await page.locator('.product_sort_container').selectOption ('hilo')
   const price = await page.locator('.inventory_item_price').allTextContents();
  const numbericprice = price.map(p=> Number(p.replace('$', '')))
   const sortedprice = [...numbericprice].sort((a , b) => b - a)        ;
   expect (numbericprice).toEqual (sortedprice);
});


test('Verify data sorting by price low to high', async ({ productsPage, loginPage, page }) =>
{
    await page.locator('.product_sort_container').selectOption ('lohi')
   const price = await page.locator('.inventory_item_price').allTextContents();
const numberprice = price.map(p=>Number(p.replace('$','')))
   const sortedprice = [...numberprice].sort((a , b) => a -b);
   expect (numberprice).toEqual (sortedprice);
});

test('Verify user can add a product to the shopping cart', async ({ productsPage, loginPage, page }) =>
{
    await expect(page).toHaveURL(/inventory.html/);
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce labs backpack')
  
});

test('Verify user can remove product from the shopping cart', async ({ productsPage, loginPage, page }) =>
{
    await expect(page).toHaveURL(/inventory.html/);
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   await page.locator('.shopping_cart_link').click();
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack')
  await page.locator('#remove-sauce-labs-backpack').click();
  await expect(page.locator('.cart_item')).toHaveCount(0);
   await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});
});
