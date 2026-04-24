import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ArtService } from '../../../core/services/art.service';

import { ArtistListComponent } from './artist-list';

describe('ArtistList', () => {
  let component: ArtistListComponent;
  let fixture: ComponentFixture<ArtistListComponent>;

  beforeEach(async () => {
    const artServiceMock = {
      getArtists: () =>
        of({
          data: [],
          pagination: { total: 0, limit: 8, offset: 0, total_pages: 1, current_page: 1 },
        }),
      searchArtists: () =>
        of({
          data: [],
          pagination: { total: 0, limit: 8, offset: 0, total_pages: 1, current_page: 1 },
        }),
    };

    await TestBed.configureTestingModule({
      imports: [ArtistListComponent],
      providers: [{ provide: ArtService, useValue: artServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtistListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
