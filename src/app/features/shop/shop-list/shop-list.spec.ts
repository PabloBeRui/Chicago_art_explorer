import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ShopService } from '../../../core/services/shop.service';

import { ShopListComponent } from './shop-list';

describe('ShopList', () => {
  let component: ShopListComponent;
  let fixture: ComponentFixture<ShopListComponent>;

  beforeEach(async () => {
    const shopServiceMock = {
      getProducts: () =>
        of({
          data: [],
          pagination: { total: 0, limit: 12, offset: 0, total_pages: 1, current_page: 1 },
        }),
      searchProducts: () =>
        of({
          data: [],
          pagination: { total: 0, limit: 12, offset: 0, total_pages: 1, current_page: 1 },
        }),
    };

    await TestBed.configureTestingModule({
      imports: [ShopListComponent],
      providers: [{ provide: ShopService, useValue: shopServiceMock }],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
