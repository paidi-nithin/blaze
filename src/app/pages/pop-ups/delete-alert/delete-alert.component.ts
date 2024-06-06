import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-delete-alert',
  templateUrl: './delete-alert.component.html',
  styleUrls: ['./delete-alert.component.scss']
})
export class DeleteAlertComponent implements OnInit {


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<DeleteAlertComponent>,
  ){

  }

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

}
