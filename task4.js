const { Builder, By, Key, until } = require('selenium-webdriver');

async function searchAndScreenshot() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        // Open DuckDuckGo
        await driver.get('https://www.duckduckgo.com');

        // Type 'Selenium WebDriver' into the search box and press Enter
        await driver.findElement(By.name('q')).sendKeys('Selenium WebDriver', Key.ENTER);


        // Wait for search results to appear
        await driver.wait(
            until.elementLocated(By.css('h2 a')), 
            5000
        );

        // Find all search results
        let allResults = await driver.findElements(By.css('h2 a'));

        // Get the first three results
        console.log("First result:", await allResults[0].getText());
        console.log("Second result:", await allResults[1].getText());
        console.log("Third result:", await allResults[2].getText());

        // Take a screenshot of the results page
        let screenshot = await driver.takeScreenshot();
        require('fs').writeFileSync('./screenshots/duckduckgo_results.png', screenshot, 'base64');
        console.log('Screenshot saved as ./screenshots/duckduckgo_results.png');
        
    } finally {
        // Close the browser
        await driver.quit();
    }
}

searchAndScreenshot();
