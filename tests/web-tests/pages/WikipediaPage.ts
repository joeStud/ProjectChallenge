import { Page } from "@playwright/test";
import fs from "fs";
import https from "https";
import path from "path";
import { statSync } from "fs";

export class WikipediaPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToPokemon(pokemonName: string) {
    await this.page.goto(`https://en.wikipedia.org/wiki/${pokemonName}`);
    console.log(
      `navegado a la página de Wikipedia del Pokémon: ${pokemonName}`
    );
  }

  async getTitle(): Promise<string> {
    const title = await this.page.title();
    console.log(`El título de la página es: ${title}`);
    return title;
  }

  async getInfoboxTitle(): Promise<string> {
    // Obtener el título del infobox
    const title = await this.page
      .locator("th.infobox-above.notheme")
      .innerText();
    if (!title) {
      throw new Error("No se encontró el título en el elemento infobox.");
    }
    return title.trim();
  }

  /* async getInfoboxTitleByText(expectedText: string): Promise<void> {
    const title = await this.page
      .locator("th.infobox-above.notheme")
      .innerText();
    if (!title) {
      throw new Error("No se encontró el título en el elemento infobox.");
    }

    if (title.trim() !== expectedText) {
      throw new Error(
        `El título del infobox no coincide. Se esperaba: "${expectedText}", pero se obtuvo: "${title.trim()}".`
      );
    }
  } */

  async downloadPokemonImage(): Promise<string> {
    // Localizar el elemento <img> dentro del enlace
    const imageElement = this.page.locator(
      "span.mw-default-size > a.mw-file-description > img"
    );

    // Obtener la URL de la imagen desde el atributo 'src'
    const imageUrl = await imageElement.getAttribute("src");
    if (!imageUrl) {
      throw new Error("No se pudo encontrar la URL de la imagen.");
    }

    // Construir la URL completa (agregar el dominio si es necesario)
    const fullImageUrl = imageUrl.startsWith("//")
      ? `https:${imageUrl}`
      : imageUrl;

    // Ruta de la carpeta 'images'
    const imagesDir = path.resolve("images");
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir); // Crear la carpeta si no existe
    }

    // Ruta del archivo a descargar
    const fileName = "pokemon_image.png";
    const downloadPath = path.join(imagesDir, fileName);

    // Descargar la imagen y sobrescribir si ya existe
    const file = fs.createWriteStream(downloadPath);
    await new Promise<void>((resolve, reject) => {
      https
        .get(fullImageUrl, (response) => {
          response.pipe(file);
          file.on("finish", () => {
            file.close();

            // Validar la extensión del archivo
            const ext = path.extname(downloadPath).toLowerCase();
            const validExtensions = [".jpg", ".jpeg", ".png", ".svg"];
            if (!validExtensions.includes(ext)) {
              reject(new Error(`Extensión de archivo inválida: ${ext}`));
            }

            // Validar el tamaño del archivo
            const stats = statSync(downloadPath);
            if (stats.size > 500000) {
              reject(
                new Error(
                  `El tamaño del archivo excede el límite: ${stats.size} bytes`
                )
              );
            }

            // Loguear fecha y hora de finalización
            const endTime = new Date().toISOString();
            console.log(`Imagen descargada exitosamente en: ${downloadPath}`);
            console.log(`Descarga completada exitosamente el: ${endTime}`);
            resolve();
          });
        })
        .on("error", (err) => {
          fs.unlink(downloadPath, () => {});
          reject(new Error(`Error al descargar la imagen: ${err.message}`));
        });
    });

    return fileName;
  }

  async takeScreenshotOnFailure(testName: string): Promise<void> {
    const screenshotPath = `screenshots/${testName}.png`;
    await this.page.screenshot({ path: screenshotPath });
    console.log(`Captura de pantalla guardada en: ${screenshotPath}`);
  }

  async getTitleAndAuthor(): Promise<{ title: string; author: string }> {
    // Localizar el título del dibujo
    const titleElement = this.page.locator(".infobox-caption");
    const titleText = await titleElement.innerText();

    if (!titleText) {
      throw new Error(
        "No se pudo encontrar el título del dibujo en la página."
      );
    }

    // Extraer el autor del dibujo
    const authorElement = titleElement.locator("a");
    const authorText = await authorElement.innerText();

    if (!authorText) {
      throw new Error("No se pudo encontrar el autor del dibujo en la página.");
    }

    console.log(`Título del dibujo: ${titleText}`);
    console.log(`Autor del dibujo: ${authorText}`);

    return { title: titleText.trim(), author: authorText.trim() };
  }

  /* async getTitleAndAuthor(): Promise<{ title: string; author: string }> {
    const titleElement = this.page.locator(".infobox-caption");
    await titleElement.waitFor({ timeout: 60000 });
    const isTitleVisible = await titleElement.isVisible();

    if (!isTitleVisible) {
      throw new Error("El título del dibujo no se encontró en la página.");
    }

    const titleText = await titleElement.innerText();
    const authorElement = this.page.locator(".infobox-author");
    const authorText = await authorElement.innerText();

    return { title: titleText, author: authorText };
  } */

  async logMessage(message: string): Promise<void> {
    const logDir = path.resolve(__dirname, "../../logs");
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir);
    }
    const logFile = path.join(logDir, "test-log.txt");
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logFile, `[${timestamp}] ${message}\n`);
  }
}
