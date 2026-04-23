import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductResponse } from '../models/product.interface';

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  /** Base URL specifically for the products endpoint */
  private readonly _endpoint = 'https://api.artic.edu/api/v1/products';

  constructor(private readonly _http: HttpClient) {}

  /**
   * Fetches a general list of products for the initial shop view.
   * @param limit - Number of items to fetch (default 12 ).
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ProductResponse.
   */
  getProducts(limit: number = 12, page: number = 1): Observable<ProductResponse> {
    const fields = 'id,title,description,image_url,price_display,min_current_price,web_url';
    const url = `${this._endpoint}?page=${page}&limit=${limit}&fields=${fields}`;

    return this._http.get<ProductResponse>(url);
  }

  /**
   * Performs a search combining a text query and an optional category filter.
   * @param query - The text entered by the user in the search bar.
   * @param category - The selected product type
   * 
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ProductResponse.
   */
  searchProducts(query: string, category: string, page: number = 1): Observable<ProductResponse> {
    // Combine category and query into a single string for the API search engine
    const combinedQuery = `${category} ${query}`.trim();
    const fields = 'id,title,description,image_url,price_display,min_current_price,web_url';

    const searchUrl = `${this._endpoint}/search?q=${combinedQuery}&page=${page}&fields=${fields}`;

    return this._http.get<ProductResponse>(searchUrl);
  }
}
