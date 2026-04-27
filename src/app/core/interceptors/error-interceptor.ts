import { inject } from '@angular/core';

import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { ErrorService } from '../services/error.service';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(ErrorService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let uiMessage = '';
      let isCritical = false;

      if (error.status === 0) {
        // Client-side issue
        uiMessage =
          'Parece que no tienes conexión a internet. Por favor, revisa tu red e inténtalo de nuevo.';
        isCritical = true; // Critical -> Will show "Retry" button
      } else if (error.status >= 500) {
        // Server-side issue
        uiMessage =
          'Lamentablemente estamos experimentando problemas técnicos. Por favor, reintente o inténtelo más tarde.';
        isCritical = true; // Critical -> Will show "Retry" button
      } else {
        // 4xx Errors (e.g., 404 Not Found, 403 Forbidden)
        uiMessage = 'No hemos podido procesar tu solicitud o la información ya no existe.';
        isCritical = false; // Non-critical -> Will show "Accept" button
      }

      // Notify the centralized error service
      errorService.showError(uiMessage, isCritical);

      // Re-throw the error so individual components can handle it if needed
      return throwError(() => error);
    }),
  );
};
