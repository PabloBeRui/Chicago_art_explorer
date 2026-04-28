import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Subject } from 'rxjs';

export interface AppError {
  message: string;
  isCritical: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  private readonly _errorState = new BehaviorSubject<AppError | null>(null);
  public errorState$ = this._errorState.asObservable();
  //event that notifies components about retry action
  private readonly _retryAction = new Subject<void>();
  public retryAction$ = this._retryAction.asObservable();
  private readonly _router = inject(Router);
  private _retryCount = 0;
  /**
   * Shows an error in the application. Called by interceptors
   * or components when they want to display an error message to the user.
   * @param message The text to display.
   * @param isCritical If true, retry button, false, accept.
   */

  showError(message: string, isCritical: boolean = false): void {
    this._errorState.next({ message, isCritical });
  }

  /**
   * Clears the current error and hides the modal/toast.
   */

  cleanError(preserveRetryCount: boolean = false): void {
    this._errorState.next(null); //close modal
    //true when we want to keep the retry count
    if (!preserveRetryCount) {
      this.resetRetryAttempts();
    }
  }

  /**
   * Resets the retry counter used to decide when to return to the welcome screen.
   */
  resetRetryAttempts(): void {
    this._retryCount = 0;
  }

  /**
   * Triggers the retry action. Usually called from the "Retry" button in the Modal.
   */

  triggerRetry(): void {
    this._retryCount++;
    this.cleanError(true);

    if (this._retryCount >= 3) {
      this.resetRetryAttempts();
      //void ignore the return value
      void this._router.navigate(['/welcome']);
      return;
    }

    if (this._retryAction.observed) {
      // Check if at least one component is listening to the retry event
      this._retryAction.next(); // Notify subscribers to re-execute their data fetching logic
      return; // Exit to prevent the fallback redirection from executing
    }

    // Fallback: if no feature listens to retryAction$, stay inside the Angular app.
    void this._router.navigate(['/welcome']);
  }
}
