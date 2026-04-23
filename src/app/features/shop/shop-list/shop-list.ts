import { NgIf, NgFor } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { ShopService } from '../../../core/services/shop.service';
import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'shop-list',
  imports: [NgIf, NgFor, SearchBarComponent, PaginationComponent],
  templateUrl: './shop-list.html',
  styleUrl: './shop-list.scss',
})
export class ShopListComponent implements OnInit {
  products: Product[] = [];
  isLoading: boolean = true;

  // --- Category options ---
  categories: string[] = ['All', 'Book', 'Apparel', 'Jewelry', 'Accessories', 'Home', 'Toys'];

  // --- Filter and Pagination state ---
  currentPage: number = 1;
  totalPages: number = 1;
  currentQuery: string = '';
  currentCategory: string = ''; // 'All' translates to an empty string in the API

  private readonly _shopService = inject(ShopService);
  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.loadProducts();
  }

  // ==========================================
  // VIEW EVENTS
  // =========================================

  /** Triggered when the <search-bar> emits a new term */
  onSearch(term: string): void {
    this.currentQuery = term.trim();
    this.currentPage = 1;
    this.loadProducts();
  }

  /** Triggered when the category <select> value changes */
  onCategoryChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const category = selectElement.value;

    // "All" cleans the category filter for the API call
    this.currentCategory = category === 'All' ? '' : category;
    this.currentPage = 1;
    this.loadProducts();
  }

  /** Triggered when the <pagination> component emits a new page */
  onPageChange(newPage: number): void {
    this.currentPage = newPage;
    this.loadProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==========================================
  // Data fetching and state management
  // ==========================================

  /**
   * Reads current state (Query, Category, Page) and executes the corresponding API call
   */
  private loadProducts(): void {
    this.isLoading = true;
    // If both filters are empty, we call the general endpoint, otherwise the search endpoint
    const request$ =
      this.currentQuery === '' && this.currentCategory === ''
        ? this._shopService.getProducts(12, this.currentPage)
        : this._shopService.searchProducts(
            this.currentQuery,
            this.currentCategory,
            this.currentPage,
          );

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.products = response.data;
        this.totalPages = response.pagination?.total_pages || 1;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Shop fetch error:', err);
        this.products = [];
        this.isLoading = false;
      },
    });
  }
}
