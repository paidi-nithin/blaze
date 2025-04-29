import { Component, Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CampaignService } from 'src/app/service/campaign-service';

@Component({
  selector: 'app-analytics-table',
  templateUrl: './analytics-table.component.html',
  styleUrls: ['./analytics-table.component.scss']
})
export class AnalyticsTableComponent {
  @Input() campaignId: any;
  columns: string[] = [
    'date',
    'type_of_mail',
    'total_sent',
    'to_be_sent',
    'inbox',
    'category',
    'spam',
    'opened',
    'replied',
    'starred',

  ];
  hidedColumn: string[] = [];
  dataSource = new MatTableDataSource<any>();
  isLoading = false;

  constructor(private campaignService: CampaignService) {}

  ngOnInit(): void {
    let endDate = new Date();
    let startDate = new Date(
      endDate.getFullYear(),
      endDate.getMonth(),
      endDate.getDate() - 6
    );
    const payload = {
      start: startDate,
      end: endDate,
    };
    this.isLoading = true;
    this.campaignService.getCombineReportForCampaign(payload,this.campaignId)
      .subscribe((res: any) => {
        // this.dataSource.data = res.list.sort((a: { date:  number}, b: { date: number }) => b.date - a.date);
        this.dataSource.data = res.list.sort((a: { date: string | number | Date; }, b: { date: string | number | Date; }) => new Date(b.date).getTime() - new Date(a.date).getTime());
        this.isLoading = false;
        
      });
  }

  onHideColumn(columnName: string, value: any) {
    const isChecked = value;
    if (isChecked) {
      this.hidedColumn = this.hidedColumn.filter((data: string) => {
        return data !== columnName;
      });
    } else {
      this.hidedColumn.push(columnName);
    }
  }

  columnVisibility(columnName: string) {
    const isColumnHided = this.hidedColumn.find((data) => {
      return data === columnName;
    });
    return isColumnHided;
  }

  filterTableHeader(label: string) {
    return label.replace(/_/g, ' ');
  }

  get getFilteredColumn(): string[] {
    const filteredColumn = this.columns.filter((data: string) => {
      return !this.hidedColumn.includes(data);
    });
    return filteredColumn;
  }

  getvalue(status:any){
    if(status == null || status == 'null'){
      return 0
    } 
    
    return status
  }

}
