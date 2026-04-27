import { NgIf } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { SpinnerService } from '../../../core/services/spinner.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-spinner',
  imports: [NgIf],
  templateUrl: './spinner.html',
  styleUrl: './spinner.scss',
})
export class SpinnerComponent implements OnInit {
  isLoading: boolean = false;

  private readonly _spinnerService = inject(SpinnerService);
  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
        this._spinnerService.isLoading$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (state: boolean) => {

        this.isLoading = state;
      },
    });
  }
}


// private readonly destroy$ = new Subject<void>();

// ngOnDestroy(): void {
//     this.destroy$.next();
//     this.destroy$.complete(); 
