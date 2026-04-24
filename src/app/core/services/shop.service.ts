import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { ProductResponse, Product } from '../models/product.interface';

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  /** Base URL specifically for the products endpoint */
  private readonly _endpoint = 'https://api.artic.edu/api/v1/products';
  private readonly _pageSize = 12; // Centralized limit to avoid inconsistencies
  private readonly _http = inject(HttpClient);

  /** * cache to store partial shop catalog (up to 100 items).
   * Populated on the very first request (load or search).
   */
  private _productsCache: Product[] | null = null;

  /**
   * CORE ENGINE: Centralized method to fetch and cache the catalog.
   * Both getProducts and searchProducts rely on this single source of truth.
   */
  private _getCatalog(): Observable<Product[]> {
    if (this._productsCache) {
      return of(this._productsCache);
    }

    const fields = 'id,title,description,image_url,min_current_price,web_url';
    //100-> API Hard Limit
    const url = `${this._endpoint}?limit=100&fields=${fields}`;

    return this._http.get<{ data: Product[] }>(url).pipe(
      map((res) => res.data), // Extract the data array from the API response
      tap((data) => (this._productsCache = data)),
    );
  }

  /**
   * Fetches the general list of products using the local cache.
   * @param limit - Number of items to fetch per page (default 12).
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ProductResponse.
   */
  getProducts(page: number = 1): Observable<ProductResponse> {
    return this._getCatalog().pipe(
      map((allProducts) => this._paginate(allProducts, page, this._pageSize)),
    );
    //_paginate only returns the products of the page
  }

  /**
   * Performs a client-side search using the local cache.
   * @param query - The text entered by the user.
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ProductResponse.
   */
  searchProducts(query: string, page: number = 1): Observable<ProductResponse> {
    const limit = this._pageSize;

    return this._getCatalog().pipe(
      map((allProducts) => {
        const cleanQuery = query.trim().toLowerCase();

        const filtered = allProducts.filter((product) => {
          const titleMatch = product.title?.toLowerCase().includes(cleanQuery);
          const descMatch = product.description?.toLowerCase().includes(cleanQuery);
          return titleMatch || descMatch;
        });

        return this._paginate(filtered, page, limit);
      }),
    );
  }

  /**
   * Helper method to slice arrays and map them to the strict API response interface.
   */
  private _paginate(items: Product[], page: number, limit: number): ProductResponse {
    const total = items.length;
    const total_pages = Math.ceil(total / limit) || 1;
    const offset = (page - 1) * limit;

    // Extract only the current page items from the full list
    const paginatedData = items.slice(offset, offset + limit);

    return {
      data: paginatedData,
      pagination: {
        total: total,
        limit: limit,
        offset: offset,
        total_pages: total_pages,
        current_page: page,
      },
    } as ProductResponse;
  }
}
