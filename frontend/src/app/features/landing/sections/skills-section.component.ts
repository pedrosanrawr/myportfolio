import { Component, inject } from '@angular/core';

import { SectionHeadingComponent } from '../../../shared/components/section-heading.component';
import { PortfolioContentService } from '../data-access/portfolio-content.service';
import { SkillChipComponent } from '../components/skill-chip.component';

@Component({
  selector: 'app-skills-section',
  imports: [SectionHeadingComponent, SkillChipComponent],
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.scss',
})
export class SkillsSectionComponent {
  protected readonly groups = inject(PortfolioContentService).getSkillGroups();
}
