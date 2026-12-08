import { test as base, expect,  type Page } from '@playwright/test';

import { LoginPage } from '../pages/loginpage.js';
import { ProductsPage } from '../pages/products.js';
import { CartPage } from '../pages/cart.js';


// 1. Define fixture types
type MyFixtures = {
    loginPage: LoginPage;
    productsPage: ProductsPage;
    cartPage: CartPage;
   
};

// 2. Extend Playwright test
export const test = base.extend<MyFixtures>({

    // Login Page fixture
    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);

    },

    // Products Page fixture
    productsPage: async ({ page }: { page: Page }, use) => {

        const productsPage = new ProductsPage(page);

        await use(productsPage);

    },

    // Cart Page fixture
    cartPage: async ({ page }: { page: Page }, use) => {

        const cartPage = new CartPage(page);

        await use(cartPage);

    },

   

});

export { expect };