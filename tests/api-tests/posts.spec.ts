import { test, expect } from "@playwright/test";
import { SecretManager } from "../../utils/secretManager";

const secretManager = new SecretManager();
const encryptedKey = secretManager.getEncryptedKey();

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

// Función para realizar la solicitud POST y adjuntar request/response a Allure
const makePostRequest = async (request: any, payload: object) => {
  const response = await request.post(BASE_URL, {
    headers: {
      "Content-Type": "application/json",
    },
    data: payload,
  });

  // Adjuntar el request al reporte de Allure
  test.info().attach("Request", {
    body: JSON.stringify({ method: "POST", url: BASE_URL, payload }),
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

// Test para crear un nuevo post

test.describe("Pruebas API - Crear Posts", () => {
  test("Crear un nuevo post válido", async ({ request }) => {
    console.log("Clave encriptada:", encryptedKey);

    const payload = {
      UserName: "test",
      Password: "test",
    };

    const startTime = Date.now();
    const { response, responseBody } = await makePostRequest(request, payload);
    const endTime = Date.now();

    // Assertions
    expect(response.status()).toBe(201); // Código de estado para creación exitosa
    expect(responseBody).toHaveProperty("id");
    expect(responseBody).toHaveProperty("UserName", "test");
    expect(responseBody).toHaveProperty("Password", "test");

    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThan(10000);

    console.log(`Test finalizado: ${new Date().toISOString()}`);
  });

  test("Crear un post en un endpoint incorrecto", async ({ request }) => {
    console.log("Clave encriptada:", encryptedKey);

    const payload = {
      UserName: "test",
      Password: "test",
    };

    const startTime = Date.now();
    const response = await request.post(`${BASE_URL}1`, {
      headers: {
        "Content-Type": "application/json",
      },
      data: payload,
    });
    const endTime = Date.now();

    // Adjuntar el request al reporte de Allure
    test.info().attach("Request", {
      body: JSON.stringify({ method: "POST", url: `${BASE_URL}1`, payload }),
      contentType: "application/json",
    });

    // Adjuntar el response al reporte de Allure
    const responseBody = await response.json();
    test.info().attach("Response", {
      body: JSON.stringify(responseBody, null, 2),
      contentType: "application/json",
    });

    // Assertions
    expect(response.status()).toBe(404); // Código de estado para endpoint incorrecto

    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThan(10000);

    console.log(`Test finalizado: ${new Date().toISOString()}`);
  });
});
