function calculateScore({ seo, marketing, business, technical }) {

    let seoScore = 0;
    let marketingScore = 0;
    let businessScore = 0;
    let technicalScore = 0;

    // SEO
    if (seo.title) seoScore += 20;
    if (seo.description !== "No encontrada") seoScore += 20;
    if (seo.h1 !== "No encontrado") seoScore += 20;
    if (seo.h2Count > 0) seoScore += 20;
    if (seo.images > 0) seoScore += 20;

    // Marketing
    if (marketing.forms > 0) marketingScore += 25;
    if (marketing.whatsapp) marketingScore += 25;
    if (marketing.emails.length > 0) marketingScore += 25;
    if (marketing.ctaCount > 0) marketingScore += 25;

    // Business
    if (business.hasPhone) businessScore += 15;
    if (business.hasEmail) businessScore += 15;
    if (business.hasWhatsApp) businessScore += 15;
    if (business.hasBooking) businessScore += 15;
    if (business.hasPricing) businessScore += 10;
    if (business.hasTestimonials) businessScore += 10;
    if (business.hasContactForm) businessScore += 10;
    if (business.hasCTA) businessScore += 10;

    // Technical
    if (technical.https) technicalScore += 20;
    if (technical.viewport) technicalScore += 15;
    if (technical.canonical) technicalScore += 15;
    if (technical.robots) technicalScore += 10;
    if (technical.favicon) technicalScore += 10;
    if (technical.schema) technicalScore += 10;
    if (technical.openGraph.title) technicalScore += 10;
    if (technical.lang !== "No definido") technicalScore += 10;

    const aiReady = Math.round(
        (seoScore + marketingScore + businessScore + technicalScore) / 4
    );

    return {
        seo: seoScore,
        marketing: marketingScore,
        business: businessScore,
        technical: technicalScore,
        aiReady,
        global: aiReady
    };
}

module.exports = calculateScore;