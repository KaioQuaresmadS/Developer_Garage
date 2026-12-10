import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Project } from '../../data/projects';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly layout = input<'list' | 'vertical' | 'desktop'>('list');
  readonly selected = input(false);
}
