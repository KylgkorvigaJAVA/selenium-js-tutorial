const { Builder, By, Key, until } = require('selenium-webdriver');

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function addDelete() {

    let driver = await new Builder()
    .forBrowser('chrome')
    .build();

    try {
        await driver.get('https://practice.expandtesting.com/add-remove-elements');

        // Wait for the Add Element button to be present
        await driver.wait(until.elementLocated(By.css('button[onclick*="addElement"]')), 5000);

        for (let i = 0; i < 5; i++) {
            await driver.findElement(By.css('button[onclick*="addElement"]')).click();
            await sleep(500);
        }

        await sleep(2000);

        for (let i = 0; i < 5; i++) {
            await driver.findElement(By.css('button[onclick*="deleteElement"]')).click();
            await sleep(500);
        }

        await sleep(5000);

    } finally {
        await driver.quit();
    }
}

addDelete();