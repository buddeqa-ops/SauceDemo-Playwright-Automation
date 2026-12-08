# SauceDemo Playwright Automation Framework

## Project Overview

This project automates the SauceDemo e-commerce application
using Playwright and TypeScript.

The framework follows the Page Object Model (POM) design
pattern and uses reusable Playwright fixtures.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- Git
- GitHub
- Sauce Labs

## Framework Design

- Page Object Model
- Custom Playwright Fixtures
- Reusable Methods
- Centralized Test Data
- Playwright Assertions

## Project Structure

- pages: Page Object classes
- tests: Automation test cases
- fixtures: Custom Playwright fixtures
- test-data: Test data

## Test Scenarios

1. Valid Login
2. Invalid Login
3. Empty Credentials
4. Product Sorting
5. Add Product to Cart
6. Remove Product from Cart
7. Checkout Validation

## How to Run

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install

Run all tests:

npx playwright test

Run tests with browser visible:

npx playwright test --headed

Generate HTML report:

npx playwright show-report

## Application Under Test

https://www.saucedemo.com/