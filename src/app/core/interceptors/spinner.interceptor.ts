import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, finalize } from 'rxjs/operators';
import { SpinnerService } from '../services/spinner.service';

/**
 * Global HTTP Interceptor to handle the loading spinner automatically.
 * It activates the spinner when a request starts and deactivates it when it finishes.
 */
export const spinnerInterceptor: HttpInterceptorFn = (req, next) => {
  const spinnerService = inject(SpinnerService);

  // 1. Turn on the spinner before the request leaves the app
  spinnerService.show();

  // 2. Pass the request to the next handler in the chain
  return next(req).pipe(
    // delay(3000),
    // 3. finalize() guarantees the spinner hides whether the request succeeds or fails
    finalize(() => spinnerService.hide()),
  );
};

