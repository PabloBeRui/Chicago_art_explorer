import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Tour, TourResponse } from '../models/tour.interface';

@Injectable({
  providedIn: 'root',
})
export class TourService {
  private readonly _endpoint = 'https://api.artic.edu/api/v1/tours';
  private readonly _pageSize = 6; //  cards per page
  private readonly _http = inject(HttpClient);

  private _toursCache: Tour[] | null = null;

  private _getCatalog(): Observable<Tour[]> {
    if (this._toursCache) {
      return of(this._toursCache);
    }

    // Explicitly ask for the rich fields needed for the UI and the Audio player
    // weight is included to sort the tours by importance as recommended by the API docs
    const fields = 'id,title,image,description,intro,intro_link,intro_transcript,weight'; //Field Selection
    const url = `${this._endpoint}?limit=100&fields=${fields}`;

    return this._http.get<{ data: Tour[] }>(url).pipe(
      map((res) => res.data),
      // Sort by weight descending, as the API suggests
      map((tours) => tours.sort((a, b) => (b.weight || 0) - (a.weight || 0))),
      tap((data) => (this._toursCache = data)),
    );
  }

  getTours(page: number = 1): Observable<TourResponse> {
    return this._getCatalog().pipe(
      map((allTours) => this._paginate(allTours, page, this._pageSize)),
    );
  }

  searchTours(query: string, page: number = 1): Observable<TourResponse> {
    const limit = this._pageSize;

    return this._getCatalog().pipe(
      map((allTours) => {
        const cleanQuery = query.trim().toLowerCase();

        const filtered = allTours.filter((tour) => {
          const titleMatch = tour.title?.toLowerCase().includes(cleanQuery);
          const descMatch = tour.description?.toLowerCase().includes(cleanQuery);
          return titleMatch || descMatch;
        });

        return this._paginate(filtered, page, limit);
      }),
    );
  }

  private _paginate(items: Tour[], page: number, limit: number): TourResponse {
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
    } as TourResponse;
  }
}
