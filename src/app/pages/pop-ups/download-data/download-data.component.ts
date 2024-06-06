import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-download-data',
  templateUrl: './download-data.component.html',
  styleUrls: ['./download-data.component.scss']
})
export class DownloadDataComponent implements OnInit {


  constructor(
    public dialogRef: MatDialogRef<DownloadDataComponent>, 
  ){

  }
  ngOnInit(): void {
    
  }

}
