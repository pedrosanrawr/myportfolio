import { Component } from '@angular/core';

@Component({
  selector: 'app-random-bubble-overlay',
  template: `<p class="bubble">Ambient popup bubbles will render here.</p>`,
  styles: [`
    .bubble {
      margin: 0;
      padding: 0.75rem 1rem;
      border-radius: 999px;
      background: rgba(220, 233, 255, 0.1);
    }
  `],
})
export class RandomBubbleOverlayComponent {}
