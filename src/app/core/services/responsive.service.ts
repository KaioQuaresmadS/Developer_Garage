import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ResponsiveService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);
  readonly mobile = signal(false);
  readonly tablet = signal(false);
  readonly coarsePointer = signal(false);

  constructor() {
    if (!this.browser) return;
    const mobile = window.matchMedia('(max-width: 599px)');
    const tablet = window.matchMedia(
      '(min-width: 600px) and (max-width: 1023px)',
    );
    const coarse = window.matchMedia('(pointer: coarse)');
    const update = (): void => {
      this.mobile.set(mobile.matches);
      this.tablet.set(tablet.matches);
      this.coarsePointer.set(coarse.matches);
    };
    update();
    mobile.addEventListener('change', update);
    tablet.addEventListener('change', update);
    coarse.addEventListener('change', update);
    this.destroyRef.onDestroy(() => {
      mobile.removeEventListener('change', update);
      tablet.removeEventListener('change', update);
      coarse.removeEventListener('change', update);
    });
  }
}
