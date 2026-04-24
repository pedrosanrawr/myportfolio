import { Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../../shared/components/section-heading.component';
import { PortfolioContentService } from '../data-access/portfolio-content.service';
import { ProjectCardComponent } from '../components/project-card.component';

@Component({
  selector: 'app-projects-section',
  imports: [SectionHeadingComponent, ProjectCardComponent],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
})
export class ProjectsSectionComponent {
  protected readonly projects = inject(PortfolioContentService).getProjects();
}
