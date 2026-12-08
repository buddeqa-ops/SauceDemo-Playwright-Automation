import { expect, type Page, type Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly productSort: Locator;
    readonly productNames: Locator;
    readonly addToCart: Locator;
    readonly shoppingCart: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
        this.productSort = page.locator('.product_sort_container');
        this.productNames = page.locator('.inventory_item_name');
        this.addToCart = page.locator('.btn_inventory');
        this.shoppingCart = page.locator('.shopping_cart_link');
    }

   
async getPageTitle() {
    return await this.pageTitle.textContent();
}

async sortProducts(sortOption: string) {
    await this.productSort.selectOption(sortOption);
}

async getProductNames() {
    return await this.productNames.allTextContents();
}

async addFirstProductToCart() {
    await this.addToCart.first().click();
}

async openShoppingCart() {
    await this.shoppingCart.click();
}

}
