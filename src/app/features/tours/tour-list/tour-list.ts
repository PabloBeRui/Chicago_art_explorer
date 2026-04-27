import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Tour } from '../../../core/models/tour.interface';
import { TourService } from '../../../core/services/tour.service';
import { SearchBarComponent } from '../../../shared/components/search-bar/search-bar';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'tour-list',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, SearchBarComponent, PaginationComponent],
  templateUrl: './tour-list.html',
  styleUrl: './tour-list.scss',
})
export class TourListComponent implements OnInit {
  tours: Tour[] = [];

  // --- Filters state and pagination ---
  currentPage: number = 1;
  totalPages: number = 1;
  currentQuery: string = '';

  // --- Audio State ---
  playingAudioId: number | null = null;
  private _currentAudioElement: HTMLAudioElement | null = null;

  private readonly _tourService = inject(TourService);
  private readonly _destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.loadTours();
  }

  // ==========================================
  // VIEW EVENTS
  // ==========================================

  onSearch(term: string): void {
    this.currentQuery = term;
    this.currentPage = 1; // Reset page 1
    this.loadTours();
  }

  onPageChange(newPage: number): void {
    this.currentPage = newPage;
    this.loadTours();
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Smooth scroll
  }

  // ==========================================
  // DATA REQUEST
  // ==========================================

  private loadTours(): void {
    const request$ =
      this.currentQuery === ''
        ? this._tourService.getTours(this.currentPage)
        : this._tourService.searchTours(this.currentQuery, this.currentPage);

    request$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe({
      next: (response) => {
        this.tours = response.data;
        this.totalPages = response.pagination?.total_pages || 1;
      },
      error: (err) => {
        console.error('Error fetching tours:', err);
        this.tours = [];
      },
    });
  }

  // ==========================================
  // AUDIO LOGIC
  // ==========================================

  toggleAudio(tourId: number, audioElement: HTMLAudioElement): void {
    // If we click the audio currently playing, pause it.
    if (this.playingAudioId === tourId) {
      audioElement.pause();
      this.playingAudioId = null;
      this._currentAudioElement = null;
      return;
    }

    // If another audio was playing, stop it first.
    this.stopCurrentAudio();

    // Play the selected audio.
    audioElement.play();
    this.playingAudioId = tourId;
    this._currentAudioElement = audioElement;

    // Reset state when audio ends naturally.
    audioElement.onended = () => {
      this.playingAudioId = null;
      this._currentAudioElement = null;
    };
  }

  private stopCurrentAudio(): void {
    if (this._currentAudioElement) {
      this._currentAudioElement.pause();
      this.playingAudioId = null;
      this._currentAudioElement = null;
    }
  }
}
