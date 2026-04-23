/**
 * Represents a single product from the museum shop.
 */
export interface Product {
  id: number;
  title: string;
  /** HTML string containing the product details */
  description: string;
  /** Absolute URL to the product image (imgix CDN) */
  image_url: string;
  /** Link to the official museum shop page */
  web_url: string;
  /** HTML string containing the formatted price, sometimes with discounts */
  price_display: string;
  /** The actual numeric price, useful for sorting or cart calculations */
  min_current_price: number;
}

/**
 * Represents the paginated response from the /products endpoint.
 */
export interface ProductResponse {
  data: Product[];
  pagination: {
    total: number;
    limit: number;
    offset: number; //e.g., page 2 from 11 to 2 -> offset: 10
    total_pages: number;
    current_page: number;
  };
}
