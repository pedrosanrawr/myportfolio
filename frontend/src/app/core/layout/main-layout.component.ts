import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { APP_NAME, SOLAR_SYSTEM_ROUTE } from '../config/app.constants';

@Component({
  selector: 'app-main-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  protected readonly appName = APP_NAME;
  protected readonly solarSystemRoute = SOLAR_SYSTEM_ROUTE;
}
