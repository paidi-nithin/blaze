import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommunicationService } from 'src/app/service/communication.service';
import { ExcelExportService } from 'src/app/service/exportexcecl.service';
import { StateService } from 'src/app/service/state.service';
import { NgxCsvParser } from 'ngx-csv-parser';
import { ColDef } from 'ag-grid-community';
import { LaunchService } from 'src/app/service/launch.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss']
})
export class ResultsComponent implements OnInit,OnDestroy,AfterViewInit  {
    // List of fields to ignore
  fieldsToIgnore: string[] = ['subComponents','publicIdentifier','companyId','companyUrn','urn','breakdown','addressWithoutCountry','addressCountryOnly','similarOrganizations'];
  JobId:any
  Errormsg:any = 'Empty';
  loader:any = true;
  
  gridOptions = {
    defaultColDef: {
      resizable: true,
    },
    autoSizeColumns: 'all',
    enableBrowserTooltips: true,
    
  };
  
   columnDefs:any = []
   rowData:any = []
   subscription:Subscription|any
   rowSubscription:Subscription|any
   excelSubscription:Subscription|any
   csvSubscription:Subscription|any
   loaderSubscription:Subscription|any

  

  constructor( 
    private communicationService:CommunicationService,
    private stateService:StateService,
    private launchService:LaunchService,
    private excelExportService: ExcelExportService,
    private ngxCsvParser: NgxCsvParser,
    private activateRoute: ActivatedRoute,
  ){
    

  }
  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
  }
  
  

  ngOnInit(): void {
    this.JobId = this.activateRoute.snapshot.params['id']
    this.subscription = this.communicationService.callcoldefs$.subscribe((profiles: any[]) => {
      this.columnDefs = profiles
      if(profiles){
      this.updateColumnDefs(profiles);


      }
      
    });
    this.rowSubscription = this.communicationService.callrowdefs$.subscribe((list:any)=>{
        this.rowData = list
        this.updateColumnDefs();
    })

    this.excelSubscription = this.communicationService.callExcelSheet$.subscribe((status:any) =>{
        if(status){
            this.exportToExcel()
        }
    })

    this.csvSubscription = this.communicationService.callcsvSheet$.subscribe((status:any) =>{
        if(status){
            this.exportToCsv()
        }
    })

    this.loaderSubscription = this.communicationService.callaggridSkeletonLoader$.subscribe((status:any) =>{
      this.loader = false
    })
    this.updateColumnDefs();
  }

  ngOnDestroy(){
    this.subscription?.unsubscribe()
    this.rowSubscription?.unsubscribe()
    this.excelSubscription?.unsubscribe()
    this.csvSubscription?.unsubscribe()
    this.loaderSubscription?.unsubscribe()

  }

  @ViewChild('agGrid') agGrid: ElementRef | any;

  

  setGridHeight() {
    const availableHeight = window.innerHeight; // Calculate the available height
    this.agGrid.nativeElement.style.height = `${availableHeight}px`;
  }
  
  updateColumnDefs(profiles?: any[]) {
    console.log("profiles dat descriptions",profiles)
    const predefinedCols: ColDef[] = [
      { headerName: 'First Name', field: 'firstName' },
      { headerName: 'Last Name', field: 'lastName' }
    ];
    const newColumnDefs: ColDef[] = [...predefinedCols];

    if (this.rowData.length) {
      const firstRow = this.rowData[0];

      Object.keys(firstRow).forEach(key => {
        if (this.fieldsToIgnore.includes(key) || key === 'firstName' || key === 'lastName') {
          return; // Skip keys in the ignore list or predefined columns
        }

        const value = (firstRow as any)[key];
        if (Array.isArray(value)) {
          value.forEach((subItem: any, index: number) => {
            Object.keys(subItem).forEach(subKey => {
              if (this.fieldsToIgnore.includes(subKey)) {
                return; // Skip sub-keys in the ignore list
              }
              newColumnDefs.push({
                headerName: `${key} ${subKey} ${index + 1}`,
                field: `${key}${index + 1}_${subKey}`
              });
            });
          });
        } else if (typeof value === 'object' && value !== null) {
          Object.keys(value).forEach(subKey => {
            if (this.fieldsToIgnore.includes(subKey)) {
              return; // Skip sub-keys in the ignore list
            }
            const headerName = `${key}_${subKey}`;
            const headerCount = newColumnDefs.filter(col => col.headerName === headerName).length + 1;
            newColumnDefs.push({
              headerName: headerCount > 1 ? `${headerName} ${headerCount}` : headerName, // Append count if headerName already exists
              field: `${key}_${subKey}`
            });
          });
        } else {
          if (this.fieldsToIgnore.includes(key) || key === 'firstName' || key === 'lastName') {
            return; // Skip keys in the ignore list or predefined columns
          }
          newColumnDefs.push({
            headerName: key,
            field: key
          });
        }
      });

      this.columnDefs = newColumnDefs;
      this.rowData = this.formatRowData(this.rowData);
    }
  }



  formatRowData(data: any[]): any[] {
   console.log("data.triggeretd",data)
    return data.map(item => {
      const formattedItem: any = {};
      Object.keys(item).forEach(key => {
        if (this.fieldsToIgnore.includes(key)) {
          return; // Skip keys in the ignore list
        }

        const value: any = (item as any)[key];
        if (Array.isArray(value)) {
          value.forEach((subItem: any, index: number) => {
            Object.keys(subItem).forEach(subKey => {
              formattedItem[`${key}${index + 1}_${subKey}`] = subItem[subKey];
            });
          });
        } else if (typeof value === 'object' && value !== null) {
          Object.keys(value).forEach(subKey => {
            formattedItem[`${key}_${subKey}`] = value[subKey];
          });
        } else {
          formattedItem[key] = value;
        }
      });
      return formattedItem;
    });
  }


  formatExportData(data: any[]): any[] {
    const formattedData: any[] = [];
    data.forEach(item => {
      const formattedItem: any = {};
      this.columnDefs.forEach((colDef: { field: any; headerName: string | number; }) => {
        const field = colDef.field;
        const keys = field.split('.');
        let value = item;
        keys.forEach((key: string | number) => {
          value = value[key];
        });
        formattedItem[colDef.headerName] = value;
      });
      formattedData.push(formattedItem);
    });
    return formattedData;
  }



  exportToExcel(): void {
    const formattedData = this.formatExportData(this.rowData);
    const boldStyle = { font: { bold: true } };
    this.excelExportService.exportJsonToExcel(formattedData, 'Results', { headerStyle: boldStyle });
}


  exportToCsv(): void {
    const formattedData = this.formatExportData(this.rowData);
    const csvData = this.convertToCsv(formattedData);
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('style', 'display:none;');
    a.href = url;
    a.download = 'results.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  convertToCsv(data: any[]): string {
    const header = Object.keys(data[0]).join(',');
    const rows = data.map(obj => Object.values(obj).join(','));
    return `${header}\n${rows.join('\n')}`;
  }



  
  

}
