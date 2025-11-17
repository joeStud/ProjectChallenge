import { Given, When, Then, After, Before, Status } from "@cucumber/cucumber";
import { chromium } from "playwright";
import { WikipediaPage } from "../pages/WikipediaPage";

let page: WikipediaPage;
let browser: any; // Explicitly define the type for browser

Before(async () => {
  const encryptedKey = "[your-encrypted-key]"; // Reemplaza con la lógica para obtener la clave encriptada si es dinámica
  console.log(`Encrypted secret key: ${encryptedKey}`);
});

Given("el usuario abre el navegador", async () => {
  browser = await chromium.launch();
  const context = await browser.newContext();
  const pwPage = await context.newPage();
  page = new WikipediaPage(pwPage);
  await page.logMessage(`Navegador abierto con clave encriptada.`);
});

When(
  "navega a la pagina de Wikipedia del Pokemon {string}",
  async (pokemonName: string) => {
    await page.navigateToPokemon(pokemonName);
    await page.logMessage(
      `Navegado a la página de Wikipedia del Pokémon: ${pokemonName}`
    );
  }
);

Then(
  "el titulo de la página debe contener {string}",
  async (expectedTitle: string) => {
    const title = await page.getTitle();
    console.log(`Título obtenido: ${title}`);

    if (!title.includes(expectedTitle)) {
      throw new Error(
        `Se esperaba que el título incluyera "${expectedTitle}", pero se obtuvo "${title}"`
      );
    }
    await page.logMessage(`Título verificado: ${title}`);
  }
);

Then("el usuario descarga la imagen", { timeout: 20000 }, async () => {
  await page.downloadPokemonImage();
  await page.logMessage(`Imagen descargada exitosamente.`);
});

Then("el usuario loguea el autor del dibujo", async () => {
  const { title, author } = await page.getTitleAndAuthor();

  await page.logMessage(`Título logueado: ${title}`);
  await page.logMessage(`Autor logueado: ${author}`);
});

Before(async () => {
  console.log("Iniciando prueba...");
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const testName = scenario.pickle.name.replace(/\s+/g, "_");
    //await page.takeScreenshotOnFailure(testName);
  }
  console.log("Prueba finalizada.");
});

After(async () => {
  await browser.close();
});
