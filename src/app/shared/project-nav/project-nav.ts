import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Project } from '../../data/projects';

@Component({
  selector: 'app-project-nav',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-nav.html',
  styleUrl: './project-nav.scss',
})
export class ProjectNav {
  readonly previous = input.required<Project>();
  readonly next = input.required<Project>();
}
