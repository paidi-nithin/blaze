import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
export class PrivacyPolicyComponent {

  

  scroll(el: HTMLElement) {
    el.scrollIntoView({behavior: 'smooth'});
}

}
