import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
})
export class LoginPageComponent implements OnInit {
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
  ) { }

  ngOnInit(): void {
    let userObj = localStorage.getItem('usrCompObj')
      ? JSON.parse(localStorage.getItem('usrCompObj') || '')
      : '';
    if (userObj.companyId && userObj.token && userObj.userId) {
      this.router.navigate([`#/work-campaign-base`]);
    } else {
      // localStorage.removeItem('activeCampaign');
    }
  }

  redirectToAccountLoginPage(): void {
    window.location.href = environment.redirectLoginUrl;
  }

 signIn() {
  // Check if running on localhost
  const returnUrl = window.location.href.includes('localhost:4200') 
    ? 'localhost:4200' 
    : environment.projectUrl;
    
  const signInLink: string = `https://auth.alore.io/?returnto=${returnUrl}`;
  this.document.location.href = signInLink;
}

  signUp() {
    const signUpLink: string =
      'https://auth.alore.io/sign-up?returnto=blaze.alore.io';
    this.document.location.href = signUpLink;
  }

  openingTermOfService() {
    window.open('../../../assets/html/termsOfService.html', '_blank');
  }

  goto(link: any) {
    switch (link) {
      case 'pricing':
        this.document.location.href = 'https://www.alore.io/pricing';
        break

      case 'resources':
        this.document.location.href = 'https://www.alore.io/e-book';
        break

      default:
        this.document.location.href = 'https://www.alore.io/';
        break
    }


  }

  navigatetodemopage(){
    this.document.location.href = 'https://www.alore.io/email-warmer';
  }

  isMobileMenuOpen = false;


  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  bookDemo() {
    this.document.location.href = 'https://www.alore.io/email-warmer';
  }
}
