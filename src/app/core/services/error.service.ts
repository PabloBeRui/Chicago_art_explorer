import { Injectable } from '@angular/core';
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
  //notify components retry action
  private readonly _retryAction = new Subject<void>();
  public retryAction$ = this._retryAction.asObservable();
  /**
   * Shows an error in the application.
   * @param message The text to display.
   * @param isCritical If true, the view should display a blocking Modal. If false, a Toast.
   */

  showError(message: string, isCritical: boolean = false): void {
    this._errorState.next({ message, isCritical });
  }

  /**
   * Clears the current error and hides the modal/toast.
   */

  cleanError(): void {
    this._errorState.next(null);
  }

  /**
   * Triggers the retry action. Usually called from the "Retry" button in the Modal.
   */

  triggerRetry(): void {
    this.cleanError();

    if (this._retryAction.observed) {
      this._retryAction.next();
      return;
    }

    // Fallback: if no feature listens to retryAction$, retry by reloading the current page.
    window.location.reload();
  }


}
