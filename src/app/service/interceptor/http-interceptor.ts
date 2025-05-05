import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ToastNotificationService } from '../toast-notification.service';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';

@Injectable()
export class HttpConfigInterceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private toastNotification: ToastNotificationService,
  ) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // Check for the custom header to skip the interceptor
    if (req.headers.has('X-Skip-Interceptor')) {
      // Remove the custom header to avoid passing it downstream
      const headers = req.headers.delete('X-Skip-Interceptor');
      const modifiedReq = req.clone({ headers });
      return next.handle(modifiedReq);
    }

    // Clone the request to add the new headers
    const authReq = req.clone({
      headers: req.headers.set(
        'Authorization',
        'Bearer ' + JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token 
      ),
    });

    return next.handle(authReq).pipe(
      map((event: HttpEvent<any>) => {
        return event;
      }),
      catchError((error: HttpErrorResponse) => {
        console.log(error);
        if (error.error.status == 403 && error.error.error == 'Forbidden') {
          (window as any).fcWidget.user.clear()
          this.router.navigateByUrl('/login');
          localStorage.clear();
        } 
        else if (error.error.status == 500){
          this.toastNotification.addNotification(
            '500',
            "Internal Server Error",
            NotificationEnum.WARNING
          );
        }
        else if (error.status === 0) {
          // Network error
          this.toastNotification.addNotification(
            'Network error occurred.',
            "Please check your internet connection.",
            NotificationEnum.WARNING
          );
        }
        else {
          this.toastNotification.addNotification(
            error.error.error,
            "",
            NotificationEnum.WARNING
          );
        }
        return throwError(error);
      })
    );
  }
}
