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

  validateUser(token: string): Observable<any> {
    const headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('X-Skip-Interceptor', 'true'); // Add the custom header

    return this.customHttpClient.get(
      environment.coreBackendUrl + '/user/validate',
      { headers }
    );
  }
}
