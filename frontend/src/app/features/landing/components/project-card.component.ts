import { Component, input } from '@angular/core';

import { ProjectSummary } from '../../../core/models/portfolio-content.model';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
})
export class ProjectCardComponent {
  readonly project = input.required<ProjectSummary>();
}
