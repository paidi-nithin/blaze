import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-limit-exceded',
  templateUrl: './limit-exceded.component.html',
  styleUrls: ['./limit-exceded.component.scss']
})
export class LimitExcededComponent {

  
  constructor(
    public dialogRef: MatDialogRef<LimitExcededComponent>,
  ) { }

  ngOnInit(): void {
  }

  upgrade(){
    const url = "https://auth.alore.io/dashboard/plans";
    window.open(url, '_blank');
  }

}
