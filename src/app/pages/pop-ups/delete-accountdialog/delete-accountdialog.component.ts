import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-delete-accountdialog',
  templateUrl: './delete-accountdialog.component.html',
  styleUrls: ['./delete-accountdialog.component.scss']
})
export class DeleteAccountdialogComponent {

  disabledButton: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<DeleteAccountdialogComponent>,
  ) { }

  ngOnInit(): void {
  }

  removeAccount(){
  }


}
