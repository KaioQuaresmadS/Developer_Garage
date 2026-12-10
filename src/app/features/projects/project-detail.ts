import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/projects';
import { FigureFrame } from '../../shared/figure-frame/figure-frame';
import { ProjectNav } from '../../shared/project-nav/project-nav';
import { StackChips } from '../../shared/stack-chips/stack-chips';
@Component({
  standalone: true,
  imports: [RouterLink, FigureFrame, ProjectNav, StackChips],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);
  readonly project = computed(() =>
    PROJECTS.find(
      (item) => item.slug === this.route.snapshot.paramMap.get('slug'),
    ),
  );
  readonly index = computed(() =>
    PROJECTS.findIndex((item) => item.slug === this.project()?.slug),
  );
  readonly previous = computed(
    () => PROJECTS[(this.index() + PROJECTS.length - 1) % PROJECTS.length],
  );
  readonly next = computed(
    () => PROJECTS[(this.index() + 1) % PROJECTS.length],
  );
}
