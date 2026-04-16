const { Builder, By, Key, until } = require('selenium-webdriver');

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function pageFrom() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {

        await driver.get('https://www.w3schools.com/html/html_forms.asp');

        await sleep(2000);

        await driver.actions().sendKeys(Key.ENTER).perform();
        await sleep(1000);

        let fname = await driver.findElement(By.name('fname'));
        let lname = await driver.findElement(By.name('lname'));

        await fname.clear();
        await lname.clear();

        await driver.findElement(By.name('fname')).sendKeys('John');
        await driver.findElement(By.name('lname')).sendKeys('Smith');

        await driver.actions().sendKeys(Key.ENTER).perform();

        await sleep(2000);

        console.log('Form submitted!');

    } finally {
        await driver.quit();
    }
}

pageFrom();
