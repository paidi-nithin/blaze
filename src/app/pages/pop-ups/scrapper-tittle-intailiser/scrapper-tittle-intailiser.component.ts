import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-scrapper-tittle-intailiser',
  templateUrl: './scrapper-tittle-intailiser.component.html',
  styleUrls: ['./scrapper-tittle-intailiser.component.scss']
})
export class ScrapperTittleIntailiserComponent implements OnInit {
  formControl = this.fb.group({
    Name: [null, [Validators.required]],
   
  });

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ScrapperTittleIntailiserComponent>,
  ){

  }
  ngOnInit(): void {
    const namecontrol = this.formControl.controls['Name'];
   
  }

}
