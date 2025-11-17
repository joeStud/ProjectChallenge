import { test } from "@playwright/test";
import { WikipediaPage } from "./pages/WikipediaPage";
import { ExcelReader } from "../../utils/excelReader";


test.describe("Validar páginas de Wikipedia para Pokémon desde Excel", () => {
  
    
    test("Validar información de Pokémon desde archivo Excel", async ({
      page,
    }) => {
      
      const wikipediaPage = new WikipediaPage(page);

      // Leer los datos del archivo Excel
      const excelData = ExcelReader.readExcel("../../data/Datos-pruebas.xlsx");
      //console.log("Datos leídos del Excel:", excelData);

      // Extraer los nombres de los Pokémon (segunda columna)
      const pokemonNames = excelData.map((row) => row[1]); // Cambiar a índice 1 para la columna de nombres
      //console.log("Nombres de Pokémon extraídos:", pokemonNames);

      for (const pokemonName of pokemonNames) {
        if (!pokemonName || typeof pokemonName !== "string") {
          throw new Error(`Nombre de Pokémon inválido: ${pokemonName}`);
        }

        console.log(`Validando página de Wikipedia para: ${pokemonName}`);
        await wikipediaPage.navigateToPokemon(pokemonName);

        const title = await wikipediaPage.getTitle();
        if (!title.toLowerCase().includes(pokemonName.toLowerCase())) {
          throw new Error(
            `El título de la página no contiene el nombre del Pokémon esperado: ${pokemonName}`
          );
        }
        console.log(`Título validado: ${title}`);

        // Loguear el autor del dibujo
        const { title: drawingTitle, author } =
          await wikipediaPage.getTitleAndAuthor();
        console.log(`Título del dibujo: ${drawingTitle}`);
        console.log(`Autor del dibujo: ${author}`);

        // Descargar la imagen del Pokémon
        await wikipediaPage.downloadPokemonImage();
        console.log(`Imagen descargada exitosamente para ${pokemonName}`);
        
      }
    });
  
});
