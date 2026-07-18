const cheerio = require("cheerio");

function analyzeTechnical(html, url = "") {

    const $ = cheerio.load(html);

    const viewport =
        $('meta[name="viewport"]').length > 0;

    const canonical =
        $('link[rel="canonical"]').attr("href") || null;

    const robots =
        $('meta[name="robots"]').attr("content") || null;

    const favicon =
        $('link[rel="icon"], link[rel="shortcut icon"]').length > 0;

    const lang =
        $("html").attr("lang") || "No definido";

    const scripts =
        $("script").length;

    const stylesheets =
        $('link[rel="stylesheet"]').length;

    const images =
        $("img").length;

    const schema =
        $('script[type="application/ld+json"]').length > 0;

    const openGraph = {
        title:
            $('meta[property="og:title"]').attr("content") || null,

        description:
            $('meta[property="og:description"]').attr("content") || null,

        image:
            $('meta[property="og:image"]').attr("content") || null
    };

    return {

        https: url.startsWith("https://"),

        viewport,

        canonical,

        robots,

        favicon,

        lang,

        scripts,

        stylesheets,

        images,

        schema,

        openGraph

    };

}

module.exports = analyzeTechnical;