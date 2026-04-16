const { Builder, By, Key, until } = require('selenium-webdriver');

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function miniProject() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {

        await driver.get('https://www.demoblaze.com');

        let menuItem = await driver.findElement(By.linkText('Laptops'));
        await menuItem.click();
        await sleep(1000);

        let allProducts = await driver.findElements(By.css('.card'));

        console.log('First five products:')
        for (let i = 0; i < 5 && i < allProducts.length; i++) {
            let title = await allProducts[i].findElement(By.css('h4')).getText();
            console.log(`${i + 1}. ${title}`);
        }

        let screenshot = await driver.takeScreenshot();
        require('fs').writeFileSync('./screenshots/demoblaze_laptops.png', screenshot, 'base64');

        await sleep(2000);

    } finally {
        // Close the browser
        await driver.quit();
    }
}

miniProject();
