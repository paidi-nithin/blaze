import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommunicationService } from 'src/app/service/communication.service';
import { ExcelExportService } from 'src/app/service/exportexcecl.service';
import { StateService } from 'src/app/service/state.service';
import { NgxCsvParser } from 'ngx-csv-parser';
import { ColDef } from 'ag-grid-community';
import { LaunchService } from 'src/app/service/launch.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss']
})
export class ResultsComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() jobdetails: any;
  @Input() launchAggridattributes:any;
  @Input() launchrowdata:any
  fieldsToIgnore: string[] = ['subComponents', 'publicIdentifier', 'companyId', 'companyUrn', 'urn', 'breakdown', 'addressWithoutCountry', 'addressCountryOnly', 'similarOrganizations', 'affiliatedOrganizationsByEmployees', 'affiliatedOrganizationsByShowcases', 'employeeCountRange', 'callToAction', 'locations', 'headquarter_line1', 'headquarter_line2'];

  // Map to maintain current and replaceable header values
  headerReplacementMap: { [key: string]: string } = {
    'addressWithCountry': 'address'
  };

  JobId: any;
  Errormsg: any = 'Empty';
  loader: any = true;
  jobtype: any;

  gridOptions = {
    defaultColDef: {
      resizable: true,
    },
    autoSizeColumns: 'all',
    enableBrowserTooltips: true,
  };

  columnDefs: any = [];
  rowData: any[] = [];
  subscription: Subscription | any;
  rowSubscription: Subscription | any;
  excelSubscription: Subscription | any;
  csvSubscription: Subscription | any;
  loaderSubscription: Subscription | any;
  routeSubscription: any;

  constructor(
    private communicationService: CommunicationService,
    private stateService: StateService,
    private launchService: LaunchService,
    private excelExportService: ExcelExportService,
    private ngxCsvParser: NgxCsvParser,
    private activateRoute: ActivatedRoute,
    private router: Router,
  ) { }

  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
  }

  ngOnInit(): void {
    console.log('coldefs from the luach component',this.launchAggridattributes)
    this.jobtype = this.jobdetails.jobs.jobType;
    this.JobId = this.activateRoute.snapshot.params['id'];
    this.subscriptions()
    this.updateColumnDefs();
  }

  

  ngOnDestroy() {
    this.subscription?.unsubscribe();
    this.rowSubscription?.unsubscribe();
    this.excelSubscription?.unsubscribe();
    this.csvSubscription?.unsubscribe();
    this.loaderSubscription?.unsubscribe();
  }

  @ViewChild('agGrid') agGrid: ElementRef | any;

  setGridHeight() {
    const availableHeight = window.innerHeight; // Calculate the available height
    this.agGrid.nativeElement.style.height = `${availableHeight}px`;
  }


  subscriptions() {
    this.subscription = this.communicationService.callcoldefs$.subscribe((profiles: any[]) => {
      this.columnDefs = profiles;
      console.log(this.columnDefs)
      this.updateColumnDefs(profiles);
      
    });
    this.rowSubscription = this.communicationService.callrowdefs$.subscribe((list: any) => {
      this.rowData = list;
      this.updateColumnDefs();
    });
    


    this.excelSubscription = this.communicationService.callExcelSheet$.subscribe((status: any) => {
      if (status) {
        this.exportToExcel();
      }
    });

    this.csvSubscription = this.communicationService.callcsvSheet$.subscribe((status: any) => {
      if (status) {
        this.exportToCsv();
      }
    });

    this.loaderSubscription = this.communicationService.callaggridSkeletonLoader$.subscribe((status: any) => {
      this.loader = false;
    });

  }

  updateColumnDefs(profiles?: any[]) {
    let predefinedCols: ColDef[];
    if (this.jobtype == 2) {
      predefinedCols = [
        { headerName: 'Company Name', field: 'companyName' },
        { headerName: 'Specialities', field: 'specialities' },
        // Add other specific columns for jobtype 2 if needed
      ];
    } else {
      predefinedCols = [
        { headerName: 'First Name', field: 'firstName' },
        { headerName: 'Last Name', field: 'lastName' },
        // Add other generic columns for other jobtypes
      ];
    }

    // Initialize new column definitions with predefined columns
    const newColumnDefs: ColDef[] = [...predefinedCols];

    // Set to keep track of unique header names
    const headerNamesSet = new Set();

    if (this.rowData && this.rowData.length) {
      const firstRow = this.rowData[0];

      Object.keys(firstRow).forEach(key => {
        if (this.fieldsToIgnore.includes(key) || key === 'firstName' || key === 'lastName' || key === 'specialities' || key === 'companyName') {
          return; // Skip keys in the ignore list or predefined columns
        }

        const value = firstRow[key];
        if (Array.isArray(value)) {
          value.forEach((subItem: any, index: number) => {
            Object.keys(subItem).forEach(subKey => {
              if (this.fieldsToIgnore.includes(subKey)) {
                return; // Skip sub-keys in the ignore list
              }
              const headerName = `${key} ${subKey} ${index + 1}`;
              const finalHeaderName = this.headerReplacementMap[headerName] || headerName;
              if (!headerNamesSet.has(finalHeaderName)) {
                newColumnDefs.push({
                  headerName: finalHeaderName,
                  field: `${key}${index + 1}_${subKey}`
                });
                headerNamesSet.add(finalHeaderName);
              }
            });
          });
        } else if (typeof value === 'object' && value !== null) {
          Object.keys(value).forEach(subKey => {
            if (this.fieldsToIgnore.includes(subKey)) {
              return; // Skip sub-keys in the ignore list
            }
            const headerName = `${key}_${subKey}`;
            const finalHeaderName = this.headerReplacementMap[headerName] || headerName;
            if (!headerNamesSet.has(finalHeaderName)) {
              newColumnDefs.push({
                headerName: finalHeaderName,
                field: `${key}_${subKey}`
              });
              headerNamesSet.add(finalHeaderName);
            }
          });
        } else {
          const headerName = key;
          const finalHeaderName = this.headerReplacementMap[headerName] || headerName;
          if (!headerNamesSet.has(finalHeaderName)) {
            newColumnDefs.push({
              headerName: finalHeaderName,
              field: key
            });
            headerNamesSet.add(finalHeaderName);
          }
        }
      });

      this.columnDefs = newColumnDefs;
      this.rowData = this.formatRowData(this.rowData);
      console.log("this.rowdata from the code", this.rowData);
    }
  }

  formatRowData(data: any[]): any[] {
    return data.map(item => {
      const formattedItem: any = {};
      Object.keys(item).forEach(key => {
        if (this.fieldsToIgnore.includes(key)) {
          return; // Skip keys in the ignore list
        }

        const value = item[key];
        if (Array.isArray(value)) {
          if (key === 'specialities') {
            formattedItem[key] = value.join(', '); // Join specialities with comma and space
          } else {
            value.forEach((subItem: any, index: number) => {
              Object.keys(subItem).forEach(subKey => {
                formattedItem[`${key}${index + 1}_${subKey}`] = subItem[subKey] !== undefined ? subItem[subKey] : null;
              });
            });
          }
        } else if (typeof value === 'object' && value !== null) {
          // Handle the specific case for foundedOn
          if (key === 'foundedOn') {
            formattedItem[key] = value.year !== undefined ? value.year : null;
          } else {
            Object.keys(value).forEach(subKey => {
              formattedItem[`${key}_${subKey}`] = value[subKey] !== undefined ? value[subKey] : null;
            });
          }
        } else {
          formattedItem[key] = value !== undefined ? value : null;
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
        formattedItem[colDef.headerName] = value !== undefined ? value : null;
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
    const rows = data.map(obj => Object.values(obj).map(value => value !== null ? value : '').join(','));
    return `${header}\n${rows.join('\n')}`;
  }
}
