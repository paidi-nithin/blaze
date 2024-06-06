import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private customHttpClient: HttpClient
  ) { }

  validateUser(token : string): Observable<any> {
    const customHeader = {
      headers: new HttpHeaders().set('Authorization', 'Bearer ' + token),
    };
    return this.customHttpClient.get(
      environment.coreBackendUrl + `/user/validate`,
      customHeader
    );
  }
}
