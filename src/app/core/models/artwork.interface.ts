/**
 * Represents the single core structure of an Artwork from AIC API.
 */
export interface Artwork {
  id: number;
  title: string;
  artist_display: string;
  image_id: string | null;
  date_display: string;
  thumbnail?: {
    alt_text: string;
    width: number;
    height: number;
  };
}

/**
 * Represents the paginated group response wrapper from the API.
 */
export interface ArtworkResponse {
  data: Artwork[];
  pagination: {
    total: number;
    limit: number;
    offset: number; //e.g., page 2 from 11 to 2 -> offset: 10
    total_pages: number;
    current_page: number;
  };
}
