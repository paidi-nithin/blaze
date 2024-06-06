import { Component } from '@angular/core';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-toast-notification',
  templateUrl: './toast-notification.component.html',
  styleUrls: ['./toast-notification.component.scss']
})
export class ToastNotificationComponent {

  constructor(
    public toastNotification : ToastNotificationService,
  ){

  }

}
