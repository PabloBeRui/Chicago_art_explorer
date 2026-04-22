import { Component, EventEmitter, OnInit, Output, inject, DestroyRef, Input } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'search-bar',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
})
export class SearchBarComponent implements OnInit {
  @Input() placeholder: string = 'Search...';

  @Output() search = new EventEmitter<string>();

  /** Reactive control for the input field */
  readonly searchControl = new FormControl('');

  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    // Escuchamos los cambios del input con operadores de filtrado
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed(this._destroyRef))
      .subscribe((value) => {
        this.search.emit(value || '');
      });
  }
}

