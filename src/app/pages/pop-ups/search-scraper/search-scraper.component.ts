import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-search-scraper',
  templateUrl: './search-scraper.component.html',
  styleUrls: ['./search-scraper.component.scss']
})
export class SearchScraperComponent implements OnInit {
searchLength: any;
selectedDateValue: any;





  constructor(
    public dialogRef: MatDialogRef<SearchScraperComponent>,
  ){

  }


  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

}
