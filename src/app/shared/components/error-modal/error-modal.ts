import { NgIf } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { AppError, ErrorService } from '../../../core/services/error.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'error-modal',
  imports: [NgIf],
  templateUrl: './error-modal.html',
  styleUrl: './error-modal.scss',
})
export class ErrorModal implements OnInit {
  currentError: AppError | null = null;

  private readonly _errorService = inject(ErrorService);
  private readonly _destroyRef = inject(DestroyRef);

  /**
   * Subscribes to the centralized error stream and keeps the modal state in sync.
   */
  ngOnInit(): void {
    this._errorService.errorState$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (error) => {
        this.currentError = error;
      },
    });
  }

  // ==========================================
  // VIEW EVENTS
  // ==========================================

  /** Closes the modal for non-critical errors. */
  onAccept(): void {
    this._errorService.cleanError();
  }

  /** Delegates retry handling to the ErrorService. */
  onRetry(): void {
    this._errorService.triggerRetry();
  }
}
