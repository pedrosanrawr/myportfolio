import { Component } from '@angular/core';

import { AppButtonComponent } from '../../../shared/ui/app-button.component';

@Component({
  selector: 'app-hero-section',
  imports: [AppButtonComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {}
