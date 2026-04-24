import { Component } from '@angular/core';

import { HeroSectionComponent } from '../sections/hero-section.component';
import { ProjectsSectionComponent } from '../sections/projects-section.component';
import { SkillsSectionComponent } from '../sections/skills-section.component';
import { CertificationsSectionComponent } from '../sections/certifications-section.component';
import { ContactSectionComponent } from '../sections/contact-section.component';

@Component({
  selector: 'app-landing-page',
  imports: [
    HeroSectionComponent,
    ProjectsSectionComponent,
    SkillsSectionComponent,
    CertificationsSectionComponent,
    ContactSectionComponent,
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent {}
