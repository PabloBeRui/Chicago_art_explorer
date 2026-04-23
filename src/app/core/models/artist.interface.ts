export interface Artist {
  id: number;
  title: string; //  artist name
  birth_date: number | null;
  death_date: number | null;
  description: string | null;
}

export interface ArtistResponse {
  data: Artist[];
  pagination: {
    total: number;
    limit: number;
    offset: number; //e.g., page 2 from 11 to 2 -> offset: 10
    total_pages: number;
    current_page: number;
  };
}
