function generateReport({

    url,

    seo,

    marketing,

    business,

    technical,

    score,

    recommendations,

    screenshot,

    htmlLength

}) {

    return {

        metadata: {

            generatedAt: new Date().toISOString(),

            version: "1.0.0",

            url

        },

        seo,

        marketing,

        business,

        technical,

        score,

        recommendations,

        assets: {

            screenshot,

            htmlLength

        }

    };

}

module.exports = generateReport;
