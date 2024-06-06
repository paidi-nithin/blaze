import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';

@Component({
  selector: 'app-connect-to-linked-in',
  templateUrl: './connect-to-linked-in.component.html',
  styleUrls: ['./connect-to-linked-in.component.scss']
})
export class ConnectToLinkedInComponent implements OnInit {

  breadcrumbData: any;
  scrapperId: any
  category: any;


  formControl = this.fb.group({
    Url: [null, [Validators.required]],

  });



  constructor(
    private fb: FormBuilder,
    private communicationService: CommunicationService,
    private router: Router,
    private activateRoute: ActivatedRoute
  ) {

  }

  ngOnInit(): void {
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'Scrap Base',
        link: '/'
      },
      {
        name: 'Tittle',
        link: ``
      }
    ];
    this.scrapperId = this.activateRoute.snapshot.params['id']
    this.category = this.activateRoute.snapshot.queryParams['category']

  }
  navigatetolaunchpage() {
    this.communicationService.CallingProgressbar({name:'Launch settings'})
    this.router.navigateByUrl(`scrapper-setup/launchsettings/${this.scrapperId}`)

  }

}
