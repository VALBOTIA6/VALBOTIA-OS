function generateRecommendations(score) {

    const recommendations = [];

    if (score.seo < 70)
        recommendations.push("Mejorar SEO On Page.");

    if (score.marketing < 70)
        recommendations.push("Añadir formularios y llamadas a la acción.");

    if (score.technical < 70)
        recommendations.push("Optimizar rendimiento y estructura técnica.");

    if (score.aiReady < 70)
        recommendations.push("Preparar la empresa para automatización con IA.");

    return recommendations;

}

module.exports = generateRecommendations;