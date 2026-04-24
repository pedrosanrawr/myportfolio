import { Component, inject } from '@angular/core';

import { SolarSystemEngine } from '../engine/solar-system.engine';

@Component({
  selector: 'app-space-scene',
  templateUrl: './space-scene.component.html',
  styleUrl: './space-scene.component.scss',
})
export class SpaceSceneComponent {
  private readonly engine = inject(SolarSystemEngine);

  constructor() {
    this.engine.initialize();
  }
}
