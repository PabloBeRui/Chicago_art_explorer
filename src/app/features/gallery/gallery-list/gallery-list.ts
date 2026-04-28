import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ArtService } from '../../../core/services/art.service';
import { ErrorService } from '../../../core/services/error.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Artwork } from '../../../core/models/artwork.interface';
import { NgFor, NgIf } from '@angular/common';
import { ImageBuilderPipe } from '../../../core/pipes/image-builder-pipe';
import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'gallery-list',
  imports: [NgFor, NgIf, ImageBuilderPipe, SearchBarComponent, PaginationComponent],
  templateUrl: './gallery-list.html',
  styleUrl: './gallery-list.scss',
})
export class GalleryListComponent implements OnInit {
  artworks: Artwork[] = [];
  isLoading: boolean = true;

  // --- Pagination and search state ---
  currentPage: number = 1;
  totalPages: number = 1;
  currentQuery: string = '';

  private readonly _artService = inject(ArtService);
  private readonly _errorService = inject(ErrorService);
  private readonly _destroyRef = inject(DestroyRef);

  /**
   * Loads initial data and listens to global retry events from the error modal.
   */
  ngOnInit(): void {
    this._errorService.resetRetryAttempts();
    this.onSearch('');
//retry subscription
    this._errorService.retryAction$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: () => {
        // Retry the exact same query/page that was active when the error happened.
        this.onSearch(this.currentQuery, this.currentPage);
      },
    });
  }

  /**
   * Called when the search-bar emits a new term or change page.
   * Handles both featured loading and specific search.
   */
  onSearch(term: string, page: number = 1): void {
    this.isLoading = true;
    const cleanTerm = term.trim();

    //save state

    this.currentQuery = cleanTerm;
    this.currentPage = page;

    const request$ =
      cleanTerm === ''
        ? this._artService.getFeaturedArtworks(8, this.currentPage)
        : this._artService.searchArtworks(cleanTerm, this.currentPage);

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.artworks = response.data;
        //API returns pagination object
        this.totalPages = response.pagination.total_pages || 1;
        this.isLoading = false;
        this._errorService.resetRetryAttempts();
      },
      error: (err) => {
        console.error('Search error:', err);
        this.isLoading = false;
      },
    });
  }
  /**
   * Handles changes from the <pagination> component
   */
  onPageChange(newPage: number): void {
    this.onSearch(this.currentQuery, newPage);

    // UX Touch: smooth upper scroll on page change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
