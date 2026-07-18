const cheerio = require("cheerio");

function analyzeMarketing(html) {

    const $ = cheerio.load(html);

    const forms = $("form").length;

    const whatsapp =
        html.toLowerCase().includes("whatsapp") ||
        html.includes("wa.me");

    const emails =
        html.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [];

    const phones =
        html.match(/\+?\d[\d\s\-()]{8,}/g) || [];

    const ctas = [];

    $("a,button").each((_, el) => {

        const text = $(el).text().trim().toLowerCase();

        if (
            text.includes("contact") ||
            text.includes("presupuesto") ||
            text.includes("demo") ||
            text.includes("reserv") ||
            text.includes("compr") ||
            text.includes("solicita")
        ) {
            ctas.push($(el).text().trim());
        }

    });

    return {

        forms,

        whatsapp,

        emails: [...new Set(emails)],

        phones: [...new Set(phones)],

        ctaCount: ctas.length,

        ctas

    };

}

module.exports = analyzeMarketing;