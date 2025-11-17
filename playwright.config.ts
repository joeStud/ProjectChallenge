import { defineConfig } from "@playwright/test";
import * as dotenv from "dotenv";
import path from "path";
import crypto from "crypto";

dotenv.config();

const environments: Record<string, string> = {
  QA: "7b5880f7-a781-4b39-9ceb-f8e3bfbce32d",
  CERT: "8ca330f7-a781-4b39-9ceb-f8e3bf51366a",
};

const currentEnvironment = process.env.ENV || "QA";
const secretKey = environments[currentEnvironment];

if (!secretKey) {
  throw new Error(
    `No se encontró una clave secreta para el ambiente: ${currentEnvironment}`
  );
}

const encryptedKey = crypto
  .createHash("sha256")
  .update(secretKey)
  .digest("hex");

console.log(
  `Clave encriptada para el ambiente ${currentEnvironment}: ${encryptedKey}`
);

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  reporter: [
    //["html", { outputFolder: "playwright-report", open: "never" }],
    ["list"], // Muestra los resultados en la consola
    ["allure-playwright"],
    ["html", { outputFolder: "playwright-report" }],
  ],
  // Genera reportes de Allure
  use: {
    headless: true,
    screenshot: "on",
    video: "on",
    trace: "on",
    baseURL:
      process.env.ENV === "QA"
        ? "https://qa.example.com"
        : "https://cert.example.com",
    
    //storageState: path.resolve(__dirname, "auth.json"),
  },
  /* Configure projects for major browsers */
  /* projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ], */
});
