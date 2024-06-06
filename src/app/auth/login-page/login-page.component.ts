import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  signInUrl = environment.redirectLoginUrl;
  isLoading = false;
  isActive = true;
  headerLink: string[] = [
    'home',
    'features',
    'product',
    'resources',
    'enterprise',
    'pricing',
  ];
  constructor(
    private router: Router,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    let userObj = localStorage.getItem('usrCompObj')
      ? JSON.parse(localStorage.getItem('usrCompObj') || '')
      : '';
    if (userObj.companyid && userObj.token && userObj.userid) {
      this.router.navigate(['/']);
    } else {
      localStorage.removeItem('activeCampaign');
    }
  }

  redirectToAccountLoginPage(): void {
    window.location.href = environment.redirectLoginUrl;
  }
  signIn() {
    const signUpLink: string = `https://auth.alore.io/?returnto=${environment.returnUrl}`;
    this.document.location.href = signUpLink;
  }

  signUp() {
    const signUpLink: string =
      `https://auth.alore.io/sign-up?returnto=${environment.returnUrl}`;
    this.document.location.href = signUpLink;
  }

  openingTermOfService() {
    window.open('../../../assets/html/termsOfService.html', '_blank');
  }

}
