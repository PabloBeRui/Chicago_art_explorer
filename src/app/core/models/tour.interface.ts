/**
 * Represents a museum audio tour.
 */
export interface Tour {
  id: number;
  title: string;
  /** Absolute URL to the tour's hero image */
  image: string;
  /** HTML string containing the tour details */
  description: string;
  /** Plain text introduction */
  intro: string;
  /** URL to the MP3 audio file for the introduction */
  intro_link: string;
  /** Text transcription of the intro audio */
  intro_transcript: string;
  /** Numeric value for sorting. Higher weight = more important */
  weight: number;
}

/**
 * Represents the paginated response from the /tours endpoint.
 */
export interface TourResponse {
  data: Tour[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
}
