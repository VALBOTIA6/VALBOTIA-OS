const cheerio = require("cheerio");

function analyzeSEO(html) {

    const $ = cheerio.load(html);

    const title = $("title").text().trim();

    const description =
        $('meta[name="description"]').attr("content") ||
        "No encontrada";

    const h1 =
        $("h1").first().text().trim() ||
        "No encontrado";

    const h2Count = $("h2").length;

    const images = $("img").length;

    const links = $("a").length;

    return {

        title,

        description,

        h1,

        h2Count,

        images,

        links

    };

}

module.exports = analyzeSEO;