import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/projects';
import { ResponsiveService } from '../../core/services/responsive.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  readonly responsive = inject(ResponsiveService);
  readonly projects = PROJECTS;
  readonly active = signal(0);

  @HostListener('window:keydown', ['$event'])
  key(event: KeyboardEvent): void {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    this.active.update(
      (index) =>
        (index + (event.key === 'ArrowRight' ? 1 : 2)) % PROJECTS.length,
    );
  }
}
