import { Component, input } from '@angular/core';

@Component({
  selector: 'app-skill-chip',
  template: `<span class="skill-chip">{{ label() }}</span>`,
  styles: [`
    .skill-chip {
      display: inline-flex;
      padding: 0.45rem 0.75rem;
      border-radius: 999px;
      background: rgba(157, 176, 216, 0.15);
    }
  `],
})
export class SkillChipComponent {
  readonly label = input.required<string>();
}
