import { Injectable } from '@angular/core';

import { ProjectSummary, SkillGroup } from '../../../core/models/portfolio-content.model';

@Injectable({ providedIn: 'root' })
export class PortfolioContentService {
  getProjects(): ProjectSummary[] {
    return [
      {
        slug: 'hotel-management-system',
        name: 'Vistainn Hotel Management System',
        summary: 'Operations-focused hotel management platform with dashboard, bookings, and reporting.',
        stack: ['Laravel', 'Angular', 'MySQL'],
      },
    ];
  }

  getSkillGroups(): SkillGroup[] {
    return [
      { title: 'Frontend', items: ['Angular', 'TypeScript', 'SCSS'] },
      { title: 'Backend', items: ['Laravel', 'PHP', 'MySQL'] },
    ];
  }
}
