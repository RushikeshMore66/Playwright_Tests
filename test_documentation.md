# Playwright Test Automation Tasks

This repository contains automated Playwright test scripts to verify the functionality of a local web application.

## Tasks Overview

*   **Task 1: Clone and Run (`tests/task1_clone_run.spec.js`)**
    Verifies that the local web application runs successfully by checking the page title and main heading.

*   **Task 2: Products Verification (`tests/task2_products.spec.js`)**
    Retrieves a list of all products, verifies there is at least one product, logs the list, and asserts the presence of a specific product.

*   **Task 3: Add to Cart (`tests/task3_cart.spec.js`)**
    Adds a product to the cart, asserts the Cart count updates correctly, and checks that a success 'toast' message appears.

*   **Task 4: End-to-End Checkout Flow (`tests/task4_checkout.spec.js`)**
    Simulates a complete user journey:
    1. Adding a product to the cart
    2. Proceeding to checkout
    3. Filling out shipping and payment details
    4. Placing the order
    5. Verifying the order confirmation

*   **Task 5: Salesforce Account Creation (`tests/task5_create_account.spec.js`)**
    Simulates creating an Account in Salesforce:
    1. Logging into Salesforce with credentials (`SF_USERNAME` and `SF_PASSWORD`).
    2. Navigating to the Accounts tab.
    3. Filling out the New Account form.
    4. Saving the Account and verifying the details.

*   **Task 6: Handling Alerts/Dialogs/Popups (`tests/task6_alerts.spec.js`)**
    Demonstrates handling JavaScript alerts using `the-internet.herokuapp.com`:
    1. Accepting a normal JS alert and verifying the result.
    2. Accepting and dismissing a confirm dialog and verifying the results.
    3. Filling text into a prompt dialog, accepting it, and verifying the result.

*   **Task 7: Handling iFrames (`tests/task7_iframes.spec.js`)**
    Demonstrates interacting with elements inside an iframe using `demoqa.com`:
    1. Navigating to the iframe test page.
    2. Accessing an iframe using a frameLocator.
    3. Verifying the visibility and text of a heading inside the iframe.

## Running the Tests

To run the Playwright tests, execute the following command in the root directory:

```bash
npx playwright test
```

To run a specific test file:

```bash
npx playwright test tests/task4_checkout.spec.js
```
