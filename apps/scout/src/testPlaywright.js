const inspectWebsite = require("./browser/playwright");

const analyzeSEO = require("./services/seoAnalyzer");
const analyzeMarketing = require("./services/marketingAnalyzer");
const analyzeBusiness = require("./services/businessAnalyzer");
const analyzeTechnical = require("./services/technicalAnalyzer");

const calculateScore = require("./services/scoreEngine");
const generateRecommendations = require("./services/recommendationEngine");

(async () => {

    console.clear();

    console.log("======================================");
    console.log("🚀 VALBOTIA SCOUT 360");
    console.log("======================================");
    console.log("");

    try {

        const url = "https://example.com";

        console.log("🌐 Analizando:", url);
        console.log("");

        const page = await inspectWebsite(url);

        const seo = analyzeSEO(page.html);
        const marketing = analyzeMarketing(page.html);
        const business = analyzeBusiness(page.html);
        const technical = analyzeTechnical(page.html, url);

        const score = calculateScore({
            seo,
            marketing,
            business,
            technical
        });

        const recommendations = generateRecommendations(score);

        console.log("======================================");
        console.log("📊 INFORME VALBOTIA");
        console.log("======================================");
        console.log("");

        console.log("🔎 SEO");
        console.table(seo);

        console.log("");

        console.log("💼 BUSINESS");
        console.table(business);

        console.log("");

        console.log("📈 MARKETING");
        console.table(marketing);

        console.log("");

        console.log("⚙️ TECHNICAL");
        console.table(technical);

        console.log("");

        console.log("🏆 SCORE");
        console.table(score);

        console.log("");

        console.log("💡 RECOMENDACIONES");

        recommendations.forEach((r, i) => {
            console.log(`${i + 1}. ${r}`);
        });

        console.log("");

        console.log("📸 Captura:");
        console.log(page.screenshot);

        console.log("");

        console.log("📄 HTML:");
        console.log(page.htmlLength + " caracteres");

        console.log("");

        console.log("✅ Análisis finalizado correctamente.");

    } catch (error) {

        console.log("");
        console.log("❌ ERROR EN EL ANÁLISIS");
        console.error(error);

    }

})();

