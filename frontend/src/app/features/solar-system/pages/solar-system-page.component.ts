import { Component } from '@angular/core';

import { CelestialInfoCardComponent } from '../components/celestial-info-card.component';
import { MessageComposerComponent } from '../components/message-composer.component';
import { SpaceSceneComponent } from '../components/space-scene.component';
import { RandomBubbleOverlayComponent } from '../overlays/random-bubble-overlay.component';
import { SpaceHudComponent } from '../overlays/space-hud.component';
import { SolarSystemStore } from '../store/solar-system.store';

@Component({
  selector: 'app-solar-system-page',
  imports: [
    CelestialInfoCardComponent,
    MessageComposerComponent,
    SpaceSceneComponent,
    RandomBubbleOverlayComponent,
    SpaceHudComponent,
  ],
  providers: [SolarSystemStore],
  templateUrl: './solar-system-page.component.html',
  styleUrl: './solar-system-page.component.scss',
})
export class SolarSystemPageComponent {
  constructor(protected readonly store: SolarSystemStore) {}
}
