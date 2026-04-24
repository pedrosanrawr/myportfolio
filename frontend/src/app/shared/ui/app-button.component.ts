import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button type="button" class="app-button">
      {{ label() }}
    </button>
  `,
  styles: [`
    .app-button {
      border: 0;
      border-radius: 999px;
      padding: 0.8rem 1.2rem;
      font: inherit;
      color: #09111f;
      background: #dce9ff;
      cursor: pointer;
    }
  `],
})
export class AppButtonComponent {
  readonly label = input('Open');
}
