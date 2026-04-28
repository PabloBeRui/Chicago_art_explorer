import { NgIf, NgFor, CurrencyPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { ErrorService } from '../../../core/services/error.service';
import { ShopService } from '../../../core/services/shop.service';
import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'shop-list',
  standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe, SearchBarComponent, PaginationComponent],
  templateUrl: './shop-list.html',
  styleUrl: './shop-list.scss',
})
export class ShopListComponent implements OnInit {
  products: Product[] = [];
  isLoading: boolean = true;
  private readonly _defaultImage = 'assets/images/default-museum-chicago.jpg';

  // --- Filter and Pagination state ---
  currentPage: number = 1;
  totalPages: number = 1;
  currentQuery: string = '';

  private readonly _shopService = inject(ShopService);
  private readonly _errorService = inject(ErrorService);
  private readonly _destroyRef = inject(DestroyRef);

  /**
   * Loads initial products and listens to retry events triggered by the error modal.
   */
  ngOnInit(): void {
    this._errorService.resetRetryAttempts();
    this.loadProducts();

    this._errorService.retryAction$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: () => {
        // Retry with the same filter and pagination state.
        this.loadProducts();
      },
    });
  }

  // ==========================================
  // VIEW EVENTS
  // ==========================================

  /** Triggered when the <search-bar> emits a new term */
  onSearch(term: string): void {
    this.currentQuery = term.trim();
    this.currentPage = 1;
    this.loadProducts();
  }

  /** Triggered when the <pagination> component emits a new page */
  onPageChange(newPage: number): void {
    // Shop pagination is backed by the local cache, so there is no HTTP request here.
    // When the browser is offline, we surface the error directly through the shared service.
    if (!navigator.onLine) {
      this._errorService.showError(
        'Parece que no tienes conexión a internet. Por favor, revisa tu red e inténtalo de nuevo.',
        true,
      );
      return;
    }

    this.currentPage = newPage;
    this.loadProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Replaces a failed product image with a local fallback image.
   * @param event - Native image error event from the template.
   */
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    if (!img) {
      return;
    }

    // Prevent loops if fallback image is also unavailable.
    img.onerror = null;
    img.src = this._defaultImage;
  }

  // ==========================================
  // DATA FETCHING & STATE MANAGEMENT
  // ==========================================

  /**
   * Shows the shared offline error message for pagination changes.
   * The modal can retry up to three times before the service redirects to welcome.
   */
  private _showOfflinePaginationError(): void {
    this._errorService.showError(
      'Parece que no tienes conexión a internet. Por favor, revisa tu red e inténtalo de nuevo.',
      true,
    );
  }

  private loadProducts(): void {
    // The catalog comes from the in-memory cache after the first fetch.
    this.isLoading = true;

    const request$ =
      this.currentQuery === ''
        ? this._shopService.getProducts(this.currentPage)
        : this._shopService.searchProducts(this.currentQuery, this.currentPage);

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.products = response.data;
        this.totalPages = response.pagination?.total_pages || 1;
        this.isLoading = false;
        this._errorService.resetRetryAttempts();
      },
      error: (err) => {
        console.error('Shop fetch error:', err);
        this.products = [];
        this.isLoading = false;
      },
    });
  }
}
