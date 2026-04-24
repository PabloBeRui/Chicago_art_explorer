import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ArtService } from '../../../core/services/art.service';

import { GalleryListComponent } from './gallery-list';

describe('GalleryList', () => {
  let component: GalleryListComponent;
  let fixture: ComponentFixture<GalleryListComponent>;

  beforeEach(async () => {
    const artServiceMock = {
      getFeaturedArtworks: () =>
        of({
          data: [],
          pagination: { total: 0, limit: 8, offset: 0, total_pages: 1, current_page: 1 },
        }),
      searchArtworks: () =>
        of({
          data: [],
          pagination: { total: 0, limit: 8, offset: 0, total_pages: 1, current_page: 1 },
        }),
    };

    await TestBed.configureTestingModule({
      imports: [GalleryListComponent],
      providers: [{ provide: ArtService, useValue: artServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(GalleryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
