import { Injectable, inject } from '@angular/core';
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

  private readonly _http = inject(HttpClient);

  // ==========================================
  //? ARTWORKS
  // ==========================================

  /**
   * Fetches a list of featured artworks for the initial view.
   * @param limit - Number of items to fetch (default 12).
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ArtworkResponse.
   */
  getFeaturedArtworks(limit: number = 12, page: number = 1): Observable<ArtworkResponse> {
    const url = `${this._endpoint}/artworks?page=${page}&limit=${limit}&fields=id,title,artist_display,image_id,date_display`;
    return this._http.get<ArtworkResponse>(url);


  }

  /**
   * Performs a search for artworks using a text term.
   * @param query - The text entered by the user.
   * @param page - The page number to fetch (default 1).
   * @returns An Observable containing the paginated response from the API.
   */
  searchArtworks(query: string, page: number = 1): Observable<ArtworkResponse> {
    const searchUrl = `${this._endpoint}/artworks/search?q=${query}&page=${page}&fields=id,title,artist_display,image_id,date_display`;
    return this._http.get<ArtworkResponse>(searchUrl);
  }

  // ==========================================
  //? AGENTS (Artistas)
  // ==========================================

  /**
   * Fetches a list of agents (artists).
   * @param limit - Number of items to fetch (default 10).
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ArtistResponse.
   */
  getArtists(limit: number = 10, page: number = 1): Observable<ArtistResponse> {
    const url = `${this._endpoint}/agents?page=${page}&limit=${limit}&fields=id,title,birth_date,death_date,description`;
    return this._http.get<ArtistResponse>(url);
  }

  /**
   * Performs a search for artists using a text term.
   * @param query - The text entered by the user.
   * @param page - The page number to fetch (default 1).
   * @returns An Observable of ArtistResponse.
   */
  searchArtists(query: string, page: number = 1): Observable<ArtistResponse> {
    const searchUrl = `${this._endpoint}/agents/search?q=${query}&page=${page}&fields=id,title,birth_date,death_date,description`;
    return this._http.get<ArtistResponse>(searchUrl);
  }
}



 //!  petición real a un servidor diseñado para devolver siempre un Error 500 u otro
    // const url = 'https://httpstat.us/500';
    // return this._http.get<ArtworkResponse>(url);
