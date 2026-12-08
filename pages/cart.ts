import { expect, type Page, type Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly itemName: Locator;
    readonly itemPrice: Locator;
    readonly removeButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.cartTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.itemName = page.locator('.inventory_item_name');
        this.itemPrice = page.locator('.inventory_item_price');
        this.removeButton = page.locator('.cart_button');
        this.continueShoppingButton = page.locator('#continue-shopping');
        this.checkoutButton = page.locator('#checkout');
    }

    // Navigate to cart page
    async openCart() {
        await this.page.locator('.shopping_cart_link').click();
    }

    // Verify cart page is displayed
    async verifyCartPage() {
        await expect(this.cartTitle).toHaveText('Your Cart');
    }

    // Verify cart contains expected number of products
    async verifyCartItemCount(count: number) {
        await expect(this.cartItems).toHaveCount(count);
    }

    // Verify product name in cart
    async verifyProductName(productName: string) {
        await expect(this.itemName).toContainText(productName);
    }

    // Remove product from cart
    async removeProduct() {
        await this.removeButton.first().click();
    }

    // Continue shopping
    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    // Proceed to checkout
    async checkout() {
        await this.checkoutButton.click();
    }
}