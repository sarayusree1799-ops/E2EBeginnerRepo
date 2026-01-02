import { test, expect } from '@playwright/test';


//either write async function ({browser}) or test('', async ({browser}) => {})
test('E2E flow on ecommerce site', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const pageURL = "https://rahulshettyacademy.com/client";
    //navigate
    await page.goto(pageURL);
    await page.locator('#userEmail').fill('sreedeept@playwright.com');
    await page.locator('#userPassword').fill('HelloHiByeBye123!');
    await page.locator('[value="Login"]').click();
    await page.locator(".card-body b").first().waitFor();
    const products = page.locator('.card-body');
    const productTitles = await page.locator('.card-body b').allTextContents();
    console.log(productTitles);
    const productName = "ZARA COAT 3";
    //get count of products present
    const countOfProducts = await products.count();
    //console.log("products count : " + countOfProducts);
    for(let i=0; i<countOfProducts; i++) {
        if (await products.nth(i).locator('b').textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart ").click();
            break;
        }
    }
    await page.locator('[routerlink="/dashboard/cart"]').click();
    await page.locator ('.cartWrap').first().waitFor();
    const bool = await page.locator('h3:has-text("'+productName+'")').isVisible();
    // also can use "${productName}" for dynamic or runtime text
    expect(bool).toBeTruthy;
    console.log('Product present in cart: ' + bool);
    await page.locator('text=Checkout').click();
    const monthOfCard = await page.locator ('[class="input ddl"]').first();
    monthOfCard.selectOption("06");
    const dateOfCard = await page.locator ('[class="input ddl"]').nth(1);
    dateOfCard.selectOption("20");
    await page.getByText('CVV Code').locator('..').locator('input').fill('328');
    //await page.getByText('Name on Card ')
    await page.getByText('Name on Card ').locator('..').locator('[class="input txt"]').fill('Sree Deepti');
    await page.locator('[placeholder*="Country"]').pressSequentially("Ind"), {delay:100};
    const optionsDrpdwn = await page.locator('[class*="ta-results"]');
    await optionsDrpdwn.waitFor();
    const availableOptions = await optionsDrpdwn.locator('button').count();
    for (let i = 0; i < availableOptions; i++) {
        const optionTxt = await optionsDrpdwn.locator('button').nth(i).textContent();
        console.log(optionTxt);
        //in Java contains here includes
        if (optionTxt === " India") {
            optionsDrpdwn.locator('button').nth(i).click();
            break;
        }
    }
    await expect(page.locator('.user__name label[type="text"]')).toHaveText("sreedeept@playwright.com");
    await page.locator('.action__submit').click();
    await page.locator('.hero-primary').isVisible();
    const thanksMsg = await page.locator('.hero-primary').textContent();
    console.log(thanksMsg);
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderID = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log("Order id number is: " + orderID);
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    const tableRows = page.locator('tr.ng-star-inserted');
    await tableRows.first().waitFor();
    const countOfRows = await tableRows.count();
    console.log(countOfRows);
    for (let i = 0; i < countOfRows; i++) {
        const orderIDInTable = await tableRows.locator('th').nth(i).textContent();
        console.log(orderIDInTable);
        if (orderID.includes(orderIDInTable)) {
            console.log("order present" + orderID);
            await tableRows.nth(i).locator('text=View').click();
            break;
        }
    }
    await expect(page.locator('.col-title + .col-text')).toHaveText(orderID.replaceAll(/[^0-9A-Za-z]/g, ''));
    //await page.pause();
})