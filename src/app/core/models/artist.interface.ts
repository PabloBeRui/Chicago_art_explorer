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
    offset: number;
    total_pages: number; //TODO
    current_page: number; //TODO
  };
}
