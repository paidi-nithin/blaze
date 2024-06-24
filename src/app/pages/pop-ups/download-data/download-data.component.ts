import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { CommunicationService } from 'src/app/service/communication.service';

@Component({
  selector: 'app-download-data',
  templateUrl: './download-data.component.html',
  styleUrls: ['./download-data.component.scss']
})
export class DownloadDataComponent implements OnInit {


  constructor(
    public dialogRef: MatDialogRef<DownloadDataComponent>,
    private communicationService:CommunicationService 
  ){

  }
  ngOnInit(): void {
    
  }
  downloadExcel(){
    this.communicationService.callTheExcel(true)
    this.dialogRef.close()
  }
  downloadCsv(){
    // trigger the function in the results csv file
    this.communicationService.callCsv(true)
    this.dialogRef.close()

    

  }

}
