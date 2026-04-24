import { Injectable } from '@angular/core';

import { CelestialMessage } from '../../../core/models/celestial-message.model';

@Injectable({ providedIn: 'root' })
export class SpaceMessagesService {
  getMessages(): CelestialMessage[] {
    return [
      {
        id: 'welcome-orbit',
        authorName: 'Christopher',
        message: 'Welcome to the solar system page.',
        celestialType: 'planet',
        orbitGroup: 'inner-ring',
        createdAt: new Date().toISOString(),
      },
    ];
  }
}
