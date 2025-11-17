# Proyecto de Pruebas Automatizadas con Playwright + TypeScript

Este proyecto contiene pruebas automatizadas utilizando Playwright y TypeScript. Las pruebas están diseñadas para validar páginas de Wikipedia de Pokémon, incluyendo la descarga de imágenes y validaciones específicas.

## Requisitos Previos

1. **Node.js**:

   - Asegúrate de tener Node.js instalado en tu sistema.
   - Puedes descargarlo desde [Node.js](https://nodejs.org/).

2. **Instalar dependencias**:

   - Después de clonar el repositorio desde GitHub, ejecuta el siguiente comando para instalar las dependencias necesarias:
     ```bash
     npm install
     ```

3. **Playwright**:
   - Playwright se instalará automáticamente con las dependencias. Si necesitas instalar los navegadores, ejecuta:
     ```bash
     npx playwright install
     ```

## Clonar y Adaptar el Proyecto

Puedes clonar este proyecto desde GitHub utilizando el siguiente comando:

```bash
git clone https://github.com/joeStud/projectChallenge.git
```

Después de clonar el proyecto, sigue los pasos mencionados en la sección de requisitos previos para instalar las dependencias y configurar el entorno.

## Ejecución de las Pruebas

### Ejecutar todas las pruebas

```bash
npx playwright test
```

### Ejecutar pruebas API

```bash
npx playwright test tests/api-tests/pokemon.spec.ts

npx playwright test tests/api-tests/posts.spec.ts
```

### Ejecutar pruebas Web

```bash
npx playwright test tests/web-tests/pokemonWikipedia.spec.ts
```

### Generar un reporte con Allure

```bash
allure generate allure-results --clean -o allure-report
```

### Abrir el reporte de Allure

```bash
allure open allure-report
```

## Estructura del Proyecto

- **tests/**: Contiene las pruebas automatizadas.
  - **api-tests/**: Pruebas para validar endpoints de APIs.
  - **web-tests/**: Pruebas para validar páginas web.
- **pages/**: Implementación del patrón Page Object Model (POM).
- **utils/**: Utilidades como lectura de archivos Excel.
- **images/**: Carpeta donde se guardan las imágenes descargadas.
- **reports/**: Reportes generados después de ejecutar las pruebas.

## Lectura del Archivo Excel

El proyecto lee directamente el archivo `Datos-pruebas.xlsx` para obtener los datos necesarios para las pruebas. No se convierte el archivo a otro formato.

## Logs y Capturas de Pantalla

- **Logs**: Se generan logs detallados para analizar el motivo de fallas en las pruebas.
- **Capturas de pantalla**: Se toman capturas de pantalla automáticamente en caso de fallas.
- **Grabaciones de video**: Se generan grabaciones de video para cada prueba.

## Buenas Prácticas

- Se utiliza el patrón Page Object Model (POM) para mantener el código organizado y escalable.
- Se aplican fixtures y anotaciones de Playwright para configurar el entorno de pruebas.
- Se generan reportes detallados con Allure para facilitar el análisis de resultados.

## Contacto

Si tienes preguntas o sugerencias, puedes contactarme en:

- **Email**: joeStud@example.com
- **GitHub**: [joeStud](https://github.com/joeStud)

## Recursos

- [Documentación de Playwright](https://playwright.dev/)
- [Documentación de Allure](https://docs.qameta.io/allure/)
- [Node.js](https://nodejs.org/)
