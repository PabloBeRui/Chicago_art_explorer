import { NgIf, NgFor } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Artwork } from '../../../core/models/artwork.interface';
import { ArtService } from '../../../core/services/art.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { subscribeOn } from 'rxjs';
import { Artist } from '../../../core/models/artist.interface';
import { SearchBarComponent } from '../../search/search-bar/search-bar';

@Component({
  selector: 'artist-list',
  imports: [SearchBarComponent, NgIf, NgFor],
  templateUrl: './artist-list.html',
  styleUrl: './artist-list.scss',
})
export class ArtistListComponent implements OnInit {
  artists: Artist[] = [];
  isLoading: boolean = true;

  private readonly _artService = inject(ArtService);
  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.onSearch(''); // Carga inicial
  }

  onSearch(term: string): void {
    this.isLoading = true;
    const cleanTerm = term.trim();

    const request$ =
      cleanTerm === '' ? this._artService.getArtists() : this._artService.searchArtists(cleanTerm);

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.artists = response.data;
        this.isLoading = false;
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
}
