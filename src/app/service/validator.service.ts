import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function spreadsheetUrlValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const urlPattern = /^(https?:\/\/)?(www\.)?docs\.google\.com\/spreadsheets\/d\/[a-zA-Z0-9-_]+\/?.*$/;
    const url = control.value;
    console.log(url)

    if (!url) {
      return null; // Don't validate empty values to allow required validator to handle it
    }

    const validUrl = urlPattern.test(url);
    return validUrl ? null : { invalidSpreadsheetUrl: true };
  };
}
