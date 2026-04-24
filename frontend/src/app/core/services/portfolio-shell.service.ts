import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PortfolioShellService {
  readonly isMenuOpen = signal(false);

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }
}
