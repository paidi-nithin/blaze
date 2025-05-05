import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-reset-modal',
  templateUrl: './reset-modal.component.html',
  styleUrls: ['./reset-modal.component.scss']
})
export class ResetModalComponent implements OnInit {



  constructor(
    public dialogRef: MatDialogRef<ResetModalComponent>,
  ){

  }





  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  reset(){
    this.dialogRef.close(true);
  }

}
