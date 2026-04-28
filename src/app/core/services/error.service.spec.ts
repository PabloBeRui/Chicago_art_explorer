import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';

import { ErrorService } from './error.service';

describe('ErrorService', () => {
  let service: ErrorService;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    service = TestBed.inject(ErrorService);
    router = TestBed.inject(Router);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should not navigate to welcome before 3 retries', () => {
    const navigateSpy = spyOn(router, 'navigate').and.resolveTo(true);
    const retrySubscription = service.retryAction$.subscribe();

    service.triggerRetry();
    service.triggerRetry();

    expect(navigateSpy).not.toHaveBeenCalled();

    retrySubscription.unsubscribe();
  });

  it('should navigate to welcome at the third retry', () => {
    const navigateSpy = spyOn(router, 'navigate').and.resolveTo(true);
    const retrySubscription = service.retryAction$.subscribe();

    service.triggerRetry();
    service.triggerRetry();
    service.triggerRetry();

    expect(navigateSpy).toHaveBeenCalledWith(['/welcome']);

    retrySubscription.unsubscribe();
  });

  it('should navigate to welcome when no feature listens to retry events', () => {
    const navigateSpy = spyOn(router, 'navigate').and.resolveTo(true);

    service.triggerRetry();

    expect(navigateSpy).toHaveBeenCalledWith(['/welcome']);
  });
});
