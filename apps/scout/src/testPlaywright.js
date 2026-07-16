const inspectWebsite = require("./browser/playwright");
const analyzeSEO = require("./services/seoAnalyzer");

(async () => {
    try {
        const page = await inspectWebsite("https://example.com");

        const result = analyzeSEO(page.html);

        console.log(result);

    } catch (err) {
        console.error(err);
    }
})();