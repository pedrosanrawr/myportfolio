import { Component, input } from '@angular/core';

import { CelestialMessage } from '../../../core/models/celestial-message.model';

@Component({
  selector: 'app-celestial-info-card',
  templateUrl: './celestial-info-card.component.html',
  styleUrl: './celestial-info-card.component.scss',
})
export class CelestialInfoCardComponent {
  readonly message = input<CelestialMessage | null>(null);
}
