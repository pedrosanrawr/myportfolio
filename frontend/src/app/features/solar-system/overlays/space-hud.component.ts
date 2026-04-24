import { Component } from '@angular/core';

@Component({
  selector: 'app-space-hud',
  template: `
    <div class="space-hud">
      <span>Filters</span>
      <span>Orbit map</span>
      <span>Activity</span>
    </div>
  `,
  styles: [`
    .space-hud {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
  `],
})
export class SpaceHudComponent {}
