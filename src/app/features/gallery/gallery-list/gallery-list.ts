import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ArtService } from '../../../core/services/art.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Artwork } from '../../../core/models/artwork.interface';
import { NgFor, NgIf } from '@angular/common';
import { ImageBuilderPipe } from '../../../core/pipes/image-builder-pipe';
import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar';

@Component({
  selector: 'gallery-list',
  imports: [NgFor, NgIf, ImageBuilderPipe, SearchBarComponent],
  templateUrl: './gallery-list.html',
  styleUrl: './gallery-list.scss',
})
export class GalleryListComponent implements OnInit {
  artworks: Artwork[] = [];
  isLoading: boolean = true;

  private readonly _artService = inject(ArtService);
  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.onSearch('');
  }

  /**
   * Called when the search-bar emits a new term.
   * Handles both featured loading and specific search.
   */
  onSearch(term: string): void {
    this.isLoading = true;
    const cleanTerm = term.trim();

    const request$ =
      cleanTerm === ''
        ? this._artService.getFeaturedArtworks()
        : this._artService.searchArtworks(cleanTerm);

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.artworks = response.data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Search error:', err);
        this.isLoading = false;
      },
    });
  }
}
