import { Injectable, computed, signal } from '@angular/core';
import { CommunityEvent } from '../models/community-event';
import { SAMPLE_EVENTS } from '../data/sample-events';

const STORAGE_KEY = 'together-calendar';

@Injectable({ providedIn: 'root' })
export class EventService {
  // Story 1: the list of local events
  readonly events = signal<CommunityEvent[]>(SAMPLE_EVENTS);

  // Story 2: ids of events saved to My calendar, kept in localStorage
  readonly savedEventIds = signal<number[]>(this.loadSavedIds());

  // Story 3: the saved events themselves, for My calendar
  readonly savedEvents = computed(() =>
    this.events().filter((communityEvent) => this.savedEventIds().includes(communityEvent.id)),
  );

  isSaved(eventId: number): boolean {
    return this.savedEventIds().includes(eventId);
  }

  // Story 2: add an event to My calendar
  addToCalendar(eventId: number): void {
    if (this.isSaved(eventId)) {
      return;
    }
    this.savedEventIds.update((savedIds) => [...savedIds, eventId]);
    this.persist();
  }

  // Story 4: remove an event from My calendar
  removeFromCalendar(eventId: number): void {
    this.savedEventIds.update((savedIds) => savedIds.filter((savedId) => savedId !== eventId));
    this.persist();
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.savedEventIds()));
  }

  private loadSavedIds(): number[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }
}
