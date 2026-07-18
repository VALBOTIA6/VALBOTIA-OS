const inspectWebsite = require("../browser/playwright");

const analyzeSEO = require("../services/seoAnalyzer");
const analyzeMarketing = require("../services/marketingAnalyzer");
const analyzeBusiness = require("../services/businessAnalyzer");
const analyzeTechnical = require("../services/technicalAnalyzer");

const calculateScore = require("../services/scoreEngine");
const generateRecommendations = require("../services/recommendationEngine");

const generateReport = require("../reports/generator");

async function auditWebsite(url) {

    try {

        // 1. Obtener la web
        const page = await inspectWebsite(url);

        // 2. Analizar HTML
        const seo = analyzeSEO(page.html);

        const marketing = analyzeMarketing(page.html);

        const business = analyzeBusiness(page.html);

        const technical = analyzeTechnical(page.html, url);

        // 3. Calcular puntuación
        const score = calculateScore({
            seo,
            marketing,
            business,
            technical
        });

        // 4. Recomendaciones
        const recommendations =
            generateRecommendations(score);

        // 5. Informe final
        return generateReport({

            url,

            seo,

            marketing,

            business,

            technical,

            score,

            recommendations,

            screenshot: page.screenshot,

            htmlLength: page.htmlLength

        });

    } catch (error) {

        throw new Error(
            "Audit Engine Error: " + error.message
        );

    }

}

module.exports = auditWebsite;
