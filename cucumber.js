module.exports = {
  default: {
    require: ["tests/web-tests/step-definitions/**/*.ts"], // Ruta a los step definitions
    format: ["progress",
      "json:reports/cucumber-report.json"],
      
    paths: ["tests/web-tests/features/**/*.feature"], // Ruta a los archivos .feature
    publishQuiet: true,
    requireModule: ["ts-node/register"], // Soporte para TypeScript
  },
};
