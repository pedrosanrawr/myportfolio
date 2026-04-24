import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <div class="section-heading">
      <p class="section-heading__eyebrow">{{ eyebrow() }}</p>
      <h2>{{ title() }}</h2>
    </div>
  `,
  styles: [`
    .section-heading {
      display: grid;
      gap: 0.35rem;
    }

    .section-heading__eyebrow {
      margin: 0;
      font-size: 0.75rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #9db0d8;
    }

    h2 {
      margin: 0;
      font-size: clamp(1.5rem, 2vw, 2.25rem);
    }
  `],
})
export class SectionHeadingComponent {
  readonly eyebrow = input('Section');
  readonly title = input.required<string>();
}
