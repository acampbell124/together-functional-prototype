import { Injectable, signal } from '@angular/core';
import { CommunityEvent } from '../models/community-event';
import { SAMPLE_EVENTS } from '../data/sample-events';

@Injectable({ providedIn: 'root' })
export class EventService {
  readonly events = signal<CommunityEvent[]>(SAMPLE_EVENTS);

  getEvent(eventId: number): CommunityEvent | undefined {
    return this.events().find((communityEvent) => communityEvent.id === eventId);
  }
}
