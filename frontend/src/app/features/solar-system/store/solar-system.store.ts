import { Injectable, computed, inject, signal } from '@angular/core';

import { SpaceMessagesService } from '../data-access/space-messages.service';

@Injectable()
export class SolarSystemStore {
  private readonly messagesService = inject(SpaceMessagesService);
  private readonly messagesState = signal(this.messagesService.getMessages());
  private readonly selectedIdState = signal<string | null>(null);

  readonly messages = computed(() => this.messagesState());
  readonly selectedId = computed(() => this.selectedIdState());
  readonly selectedMessage = computed(() =>
    this.messagesState().find((message) => message.id === this.selectedIdState()) ?? null,
  );

  selectMessage(id: string): void {
    this.selectedIdState.set(id);
  }
}
