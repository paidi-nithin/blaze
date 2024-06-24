import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';

@Injectable({
  providedIn: 'root'
})
export class ExcelExportService {

  constructor() { }

  public exportJsonToExcel(jsonData: any[], excelFileName: string = 'exported_data', options?: { headerStyle?: any }): void {
    if (!jsonData || jsonData.length === 0) {
      console.error('No data available for export');
      return;
    }
    const filteredData = jsonData.filter(row => row != null);
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(filteredData);

    // Apply header style if provided
    if (options && options.headerStyle) {
      const ref = worksheet['!ref'];
      if (typeof ref === 'string') {
        const range = XLSX.utils.decode_range(ref);
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const headerCell = XLSX.utils.encode_cell({ r: 0, c: C });
          worksheet[headerCell].s = options.headerStyle;
        }
      } else {
        console.error('Invalid range format in worksheet');
      }
    }

    const workbook: XLSX.WorkBook = {
      Sheets: { 'data': worksheet },
      SheetNames: ['data']
    };
    XLSX.writeFile(workbook, `${excelFileName}.xlsx`);
  }
}
