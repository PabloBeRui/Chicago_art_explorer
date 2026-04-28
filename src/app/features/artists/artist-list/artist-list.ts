import { NgIf, NgFor } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ArtService } from '../../../core/services/art.service';
import { ErrorService } from '../../../core/services/error.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Artist } from '../../../core/models/artist.interface';
import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'artist-list',
  imports: [SearchBarComponent, NgIf, NgFor, PaginationComponent],
  templateUrl: './artist-list.html',
  styleUrl: './artist-list.scss',
})
export class ArtistListComponent implements OnInit {
  artists: Artist[] = [];
  isLoading: boolean = true;

  // --- Pagination and search state ---
  currentPage: number = 1;
  totalPages: number = 1;
  currentQuery: string = '';

  private readonly _artService = inject(ArtService);
  private readonly _errorService = inject(ErrorService);
  private readonly _destroyRef = inject(DestroyRef);
  /**
   * Loads the first page and subscribes to global retry events.
   */
  ngOnInit(): void {
    this._errorService.resetRetryAttempts();
    this.onSearch('');

    this._errorService.retryAction$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: () => {
        // Re-run the last user context (query + page) after a retry action.
        this.onSearch(this.currentQuery, this.currentPage);
      },
    });
  }

  onSearch(term: string, page: number = 1): void {
    this.isLoading = true;
    const cleanTerm = term.trim();

    // Save state
    this.currentQuery = cleanTerm;
    this.currentPage = page;

    const request$ =
      cleanTerm === ''
        ? this._artService.getArtists(8, this.currentPage)
        : this._artService.searchArtists(cleanTerm, this.currentPage);

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.artists = response.data;
        this.totalPages = response.pagination.total_pages || 1;
        this.isLoading = false;
        this._errorService.resetRetryAttempts();
      },
      error: (err) => {
        console.error('Artists search error:', err);
        this.artists = [];
        this.isLoading = false;
      },
    });
  }

  /**
   * Extracts the initials from the artist's name for the Avatar.
   * Ex: "Vincent van Gogh" -> "VG"
   */
  getInitials(name: string): string {
    if (!name) return '??';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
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
