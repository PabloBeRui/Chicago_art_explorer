import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ArtworkResponse } from '../models/artwork.interface';

@Injectable({
  providedIn: 'root',
})
export class ArtService {
  /** Base URL for the artworks endpoint */
  private readonly endpoint = 'https://api.artic.edu/api/v1/artworks';

  constructor(private readonly http: HttpClient) {}

  /**
   * Fetches a list of featured artworks for the initial view.
   * @param limit - Number of items to fetch (default 10).
   * @returns An Observable of ArtworkResponse.
   */
  getFeaturedArtworks(limit: number = 10): Observable<ArtworkResponse> {
    const url = `${this.endpoint}?limit=${limit}&fields=id,title,artist_display,image_id,date_display`;
    return this.http.get<ArtworkResponse>(url);
  }
}
