import { test, expect } from "@playwright/test";
import { SecretManager } from "../../utils/secretManager";
import { ExcelReader } from "../../utils/excelReader";

const secretManager = new SecretManager();
const encryptedKey = secretManager.getEncryptedKey();
const testData = ExcelReader.readExcel("./data/Datos-pruebas.xlsx"); // Excluir la cabecera

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

// Función para realizar la solicitud y adjuntar request/response a Allure
const makeRequest = async (request: any, endpoint: string) => {
  const response = await request.get(endpoint);

  // Adjuntar el request al reporte de Allure
  test.info().attach("Request", {
    body: JSON.stringify({ method: "GET", url: endpoint }),
    contentType: "application/json",
  });

  // Adjuntar el response al reporte de Allure
  const responseBody = await response.json();
  test.info().attach("Response", {
    body: JSON.stringify(responseBody, null, 2),
    contentType: "application/json",
  });

  return { response, responseBody };
};

// Función para validar un Pokémon existente
const validatePokemon = async (request: any, idOrName: string) => {
  const endpoint = `${BASE_URL}/${idOrName}`;
  const startTime = Date.now();
  const { response, responseBody } = await makeRequest(request, endpoint);
  const endTime = Date.now();

  // Validaciones
  expect(response.status()).toBe(200);
  expect(responseBody).toHaveProperty("id");
  expect(responseBody).toHaveProperty("name");
  expect(responseBody).toHaveProperty("abilities");

  const responseTime = endTime - startTime;
  expect(responseTime).toBeLessThan(10000);

  console.log(`Test finalizado para ${idOrName}: ${new Date().toISOString()}`);
};

// Test para validar Pokémon por ID y Nombre

test.describe("Pruebas API - Pokémon por ID", () => {
  testData.forEach(([id]) => {
    test(`Validar Pokémon con ID que existe: ${id}`, async ({ request }) => {
      console.log("Clave encriptada:", encryptedKey);
      await validatePokemon(request, id);
    });
  });
});

test.describe("Pruebas API - Pokémon por Nombre", () => {
  testData.forEach(([_, name]) => {
    test(`Validar Pokémon con Nombre que existe: ${name}`, async ({ request }) => {
      console.log("Clave encriptada:", encryptedKey);
      await validatePokemon(request, name);
    });
  });
});

test("Validar respuesta 404 para Pokémon con nombre que no existe", async ({
  request,
}) => {
  const invalidId = "747349";
  const startTime = Date.now();
  const response = await request.get(
    `https://pokeapi.co/api/v2/pokemon/${invalidId}`
  );
  const endTime = Date.now();

  // Attach request and response to Allure report
  test.info().attach("Request", {
    body: JSON.stringify({
      method: "GET",
      url: `https://pokeapi.co/api/v2/pokemon/${invalidId}`,
    }),
    contentType: "application/json",
  });

  // Assertions
  expect(response.status()).toBe(404);

  const responseTime = endTime - startTime;
  expect(responseTime).toBeLessThan(10000);

  console.log(`Test finalizado: ${new Date().toISOString()}`);
});

test("Validar respuesta 404 para Pokémon con ID inválido", async ({
  request,
}) => {
  const invalidId = "xxx";
  const startTime = Date.now();
  const response = await request.get(
    `https://pokeapi.co/api/v2/pokemon/${invalidId}`
  );
  const endTime = Date.now();

  // Attach request and response to Allure report
  test.info().attach("Request", {
    body: JSON.stringify({
      method: "GET",
      url: `https://pokeapi.co/api/v2/pokemon/${invalidId}`,
    }),
    contentType: "application/json",
  });

  // Assertions
  expect(response.status()).toBe(404);

  const responseTime = endTime - startTime;
  expect(responseTime).toBeLessThan(10000);

  console.log(`Test finalizado: ${new Date().toISOString()}`);
});
