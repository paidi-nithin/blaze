// state.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private inputValue: string = '';
  private matselectValue:any = "";
  private optionsList:any;
  private coldefsArray:any;


  setInputValue(value: string): void {
    this.inputValue = value;
  }

  getInputValue(): string {
    return this.inputValue;
  }

  setSelectedColumn(value:any,options:any){
    this.matselectValue =value
    this.optionsList = options
  }
  getSelectedColumn(): any {
    return {index:this.matselectValue,optionsList:this.optionsList};
  }


  setColdefCols(cols:any):any{
    this.coldefsArray = cols
    
  }

  getcoldefs():any{
    return this.coldefsArray
  }

  
}
