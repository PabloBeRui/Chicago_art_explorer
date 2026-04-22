import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ArtService } from '../../../core/services/art.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Artwork } from '../../../core/models/artwork.interface';
import { NgFor, NgIf } from '@angular/common';
import { ImageBuilderPipe } from '../../../core/pipes/image-builder-pipe';

@Component({
  selector: 'app-gallery-list',
  imports: [NgFor, NgIf,ImageBuilderPipe],
  templateUrl: './gallery-list.html',
  styleUrl: './gallery-list.scss',
})
export class GalleryList implements OnInit {
  artworks: Artwork[] = [];
  isLoading: boolean = true;

  private readonly _artService = inject(ArtService);
  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this._artService
      .getFeaturedArtworks()
      .pipe(takeUntilDestroyed(this._destroyRef))
      .subscribe({
        next: (response) => {
          this.artworks = response.data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error fetching artworks', err);
          this.isLoading = false;
        },
      });
  }
}


