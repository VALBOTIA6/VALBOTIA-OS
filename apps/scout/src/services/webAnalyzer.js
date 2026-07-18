const axios = require("axios");
const cheerio = require("cheerio");

async function analyzeWebsite(url) {
    try {
        const { data } = await axios.get(url, {
    timeout: 10000
});

        const $ = cheerio.load(data);

        return {
            title: $("title").text(),
            description: $('meta[name="description"]').attr("content") || "No encontrada",
            h1: $("h1").first().text(),
            links: $("a").length,
            forms: $("form").length
        };

    } catch (error) {
        return {
            error: error.message
        };
    }
}

module.exports = analyzeWebsite;
