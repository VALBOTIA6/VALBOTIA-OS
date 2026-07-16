const { chromium } = require("playwright");

async function inspectWebsite(url) {
    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage();

    await page.goto(url, {
        waitUntil: "networkidle",
        timeout: 30000
    });

    const title = await page.title();

    await page.screenshot({
        path: "screenshot.png",
        fullPage: true
    });

    const html = await page.content();

    await browser.close();

    return {
    title,
    html,
    htmlLength: html.length,
    screenshot: "screenshot.png"
};
}

module.exports = inspectWebsite;