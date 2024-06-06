import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class ObjectiveService {

  constructor(
    private httpClient: HttpClient
  ) { }



  getAllTimeZones() {
    return this.httpClient.get(
      'https://campaign.alore.io:9092/timeZone/getAll'
    );
  }
}
