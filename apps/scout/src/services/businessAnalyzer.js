const cheerio = require("cheerio");

function analyzeBusiness(html) {
    const $ = cheerio.load(html);
    const body = $("body").text().toLowerCase();

    return {
        hasPhone: /\+?\d[\d\s\-()]{7,}/.test(body),

        hasEmail: body.includes("@"),

        hasWhatsApp:
            body.includes("whatsapp") ||
            body.includes("wa.me"),

        hasBooking:
            body.includes("reservar") ||
            body.includes("cita") ||
            body.includes("appointment") ||
            body.includes("book"),

        hasPricing:
            body.includes("precio") ||
            body.includes("tarifa") ||
            body.includes("€") ||
            body.includes("$"),

        hasTestimonials:
            body.includes("opiniones") ||
            body.includes("testimonios") ||
            body.includes("clientes") ||
            body.includes("reviews"),

        hasContactForm:
            $("form").length > 0,

        hasCTA:
            body.includes("contacta") ||
            body.includes("solicita") ||
            body.includes("empieza") ||
            body.includes("comenzar") ||
            body.includes("prueba gratis") ||
            body.includes("solicitar presupuesto"),

        forms: $("form").length,

        buttons: $("button").length
    };
}

module.exports = analyzeBusiness;