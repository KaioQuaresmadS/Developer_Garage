import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
@Component({
  selector: 'app-garage-status',
  standalone: true,
  templateUrl: './garage-status.html',
  styleUrl: './garage-status.scss',
})
export class GarageStatus {
  private readonly router = inject(Router);
  private readonly navigation = toSignal(
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)),
    { initialValue: null },
  );
  readonly open = computed(() => {
    this.navigation();
    return (
      this.router.url.startsWith('/garagem') ||
      this.router.url.startsWith('/projeto/')
    );
  });
  readonly location = computed(() =>
    this.open() ? 'BAIA 01 / A COLEÇÃO' : 'BAIA 01 / A OFICINA',
  );
}
