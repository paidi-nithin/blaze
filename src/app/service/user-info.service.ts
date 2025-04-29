import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { UserDetails } from '../model/user-comp-obj';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserInfoService {

  private methodCallSource = new Subject<void>();

    methodCalled$ = this.methodCallSource.asObservable();
    
    
    token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    
    
    customHeader = {
        headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        this.token,
    )};

    constructor(private httpClient: HttpClient) { }

    callMethod() {
        this.methodCallSource.next();
      }
    
  
    uploadImage(file: FormData) {
        
        return this.httpClient.post('https://auth.alore.io:9090/userSettings/uploadImage',file,this.customHeader)
    }

    getUserProfile(){
        
        return this.httpClient.get("https://auth.alore.io:9090/userSettings/getUserProfile",this.customHeader);
    }

    updateUserProfile(payload : any){
        return this.httpClient.post('https://auth.alore.io:9090/userSettings/updateProfile',payload,this.customHeader)
    }

    resetPassword(password: string){
        return this.httpClient.post('https://auth.alore.io:9090/user/resetPassword?password='+password,{},this.customHeader)
    }

    getUserActivity(){
        return this.httpClient.get("https://auth.alore.io:9090/activity/getByUserId",this.customHeader);
    }

    forgotPassword(email: string){
        return this.httpClient.get("https://auth.alore.io:9090/user/forgetPassword?email="+email,this.customHeader);
    }
    getUserProfileImage(){
        return this.httpClient.get("https://auth.alore.io:9090/user/getUserImage",this.customHeader )
      }

      getUserList(payload: UserDetails[]) {
        return this.httpClient.post(
          environment.coreBackendUrl + '/user/getUserList',  payload
        );
      }

      
}
