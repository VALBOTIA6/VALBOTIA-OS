require("dotenv").config();

console.clear();

console.log("======================================");
console.log("🚀 VALBOTIA SCOUT IA v0.1");
console.log("======================================");

const scout = {
  version: "0.1",
  status: "ONLINE",
  author: "VALBOTIA",
  modules: [
    "Prospector",
    "Web Analyzer",
    "AI Scoring",
    "Report Generator"
  ]
};

console.log("Estado:", scout.status);
console.log("Versión:", scout.version);

console.log("\nMódulos:");

scout.modules.forEach((m, i) => {
  console.log(`${i + 1}. ${m}`);
});

console.log("\n✅ Sistema iniciado correctamente.");