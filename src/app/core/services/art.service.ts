import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ArtworkResponse } from '../models/artwork.interface';
import { ArtistResponse } from '../models/artist.interface';

@Injectable({
  providedIn: 'root',
})
export class ArtService {
  /** Base URL for the artworks endpoint */
  private readonly _endpoint = 'https://api.artic.edu/api/v1';

  constructor(private readonly _http: HttpClient) {}

  // ==========================================
  //? ARTWORKS
  // ==========================================

  /**
   * Fetches a list of featured artworks for the initial view.
   * @param limit - Number of items to fetch (default 10).
   * @returns An Observable of ArtworkResponse.
   */
  getFeaturedArtworks(limit: number = 10): Observable<ArtworkResponse> {
    const url = `${this._endpoint}/artworks?limit=${limit}&fields=id,title,artist_display,image_id,date_display`;
    return this._http.get<ArtworkResponse>(url);
  }

  /**
   * Performs a search for artworks using a text term.
   * @param query - The text entered by the user.
   * @returns An Observable containing the paginated response from the API.
   */
  searchArtworks(query: string): Observable<ArtworkResponse> {
    const searchUrl = `${this._endpoint}/artworks/search?q=${query}&fields=id,title,artist_display,image_id,date_display`;
    return this._http.get<ArtworkResponse>(searchUrl);
  }

  // ==========================================
  //? AGENTS (Artistas)
  // ==========================================

  /**
   * Fetches a list of agents (artists).
   * @param limit - Number of items to fetch (default 10).
   * @returns An Observable of ArtistResponse.
   */
  getArtists(limit: number = 10): Observable<ArtistResponse> {
    const url = `${this._endpoint}/agents?limit=${limit}&fields=id,title,birth_date,death_date,description`;
    return this._http.get<ArtistResponse>(url);
  }

  /**
   * Performs a search for artists using a text term.
   * @param query - The text entered by the user.
   * @returns An Observable of ArtistResponse.
   */
  searchArtists(query: string): Observable<ArtistResponse> {
    const searchUrl = `${this._endpoint}/agents/search?q=${query}&fields=id,title,birth_date,death_date,description`;
    return this._http.get<ArtistResponse>(searchUrl);
  }
}
