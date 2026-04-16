const { Builder, By, Key, until } = require('selenium-webdriver');

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function pageTitle() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open Wikipedia page for Selenium
        await driver.get('https://en.wikipedia.org/wiki/Selenium_%28software%29');

        // Get the page title
        const title = await driver.getTitle();
        console.log('Page title is:', title);

        await sleep(3000);

    } finally {
        await driver.quit();
    }
}

pageTitle();
