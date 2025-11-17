import * as XLSX from "xlsx";
import fs from "fs";
import path from "path";

export class ExcelReader {
  static readExcel(filePath: string): any[] {
    const resolvedPath = path.resolve(
      __dirname,
      "./../data/Datos-pruebas.xlsx"
    );

    if (!fs.existsSync(resolvedPath)) {
      console.warn(`El archivo ${resolvedPath} no existe. Asegúrese de que el archivo esté en la ubicación correcta.`);
      return [];
    }

    const workbook = XLSX.readFile(resolvedPath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet, { header: 1 }).slice(1); // Ignorar la cabecera
  }
}
