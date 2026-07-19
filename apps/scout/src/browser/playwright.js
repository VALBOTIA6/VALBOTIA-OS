const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

/**
 * Inspecciona un sitio web y captura metadata, HTML y screenshot
 * @param {string} url - URL del sitio a auditar
 * @param {Object} options - Opciones de configuración
 * @param {number} options.timeout - Timeout en ms (default: 60000)
 * @param {string} options.screenshotDir - Directorio para screenshots (default: reports/screenshots)
 * @returns {Promise<Object>} Datos del sitio inspeccionado
 */
async function inspectWebsite(url, options = {}) {
    // Validar URL
    if (!url || typeof url !== "string") {
        throw new Error("URL inválida: debe ser una cadena válida");
    }

    const {
        timeout = 60000,
        screenshotDir = path.join(process.cwd(), "reports", "screenshots")
    } = options;

    let browser;
    try {
        // Validar URL básica
        try {
            new URL(url);
        } catch {
            throw new Error(`URL malformada: ${url}`);
        }

        browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();

        // Agregar timeout global
        page.setDefaultTimeout(timeout);

        try {
            await page.goto(url, {
                waitUntil: "domcontentloaded",
                timeout
            });
        } catch (error) {
            throw new Error(`No se pudo cargar ${url}: ${error.message}`);
        }

        const title = await page.title();
        
        // Crear directorio con mejor manejo
        fs.mkdirSync(screenshotDir, { recursive: true });

        const timestamp = Date.now();
        const screenshotPath = path.join(
            screenshotDir,
            `audit-${timestamp}.png`
        );

        const [screenshotBuffer, html] = await Promise.all([
            page.screenshot({
                path: screenshotPath,
                fullPage: true
            }),
            page.content()
        ]);

        return {
            timestamp,
            url,
            title,
            html,
            htmlLength: html.length,
            screenshot: {
                path: screenshotPath,
                filename: path.basename(screenshotPath),
                size: screenshotBuffer.length
            }
        };

    } catch (error) {
        throw new Error(`Error en inspectWebsite: ${error.message}`);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

module.exports = inspectWebsite;
