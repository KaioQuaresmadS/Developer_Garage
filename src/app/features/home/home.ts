import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Shutter } from '../../shared/shutter/shutter';

@Component({
  standalone: true,
  imports: [Shutter],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly router = inject(Router);

  navigateToGarage(): void {
    void this.router.navigateByUrl('/garagem');
  }
}
