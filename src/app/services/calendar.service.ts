import { Injectable, computed, inject, signal } from '@angular/core';
import { CalendarEntry, ReminderType } from '../models/calendar-entry';
import { EventService } from './event.service';

const STORAGE_KEY = 'together-calendar';
const REMINDER_ORDER: ReminderType[] = ['call', 'text', 'none'];

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private readonly eventService = inject(EventService);

  // Saved in localStorage so My calendar survives a page refresh
  readonly entries = signal<CalendarEntry[]>(this.load());

  // Each saved entry joined with its event, for My calendar
  readonly savedEvents = computed(() =>
    this.entries()
      .map((entry) => ({ entry, communityEvent: this.eventService.getEvent(entry.eventId) }))
      .filter((item) => item.communityEvent !== undefined),
  );

  getEntry(eventId: number): CalendarEntry | undefined {
    return this.entries().find((entry) => entry.eventId === eventId);
  }

  // Adds the event, or updates it if it is already saved
  addToCalendar(newEntry: CalendarEntry): void {
    this.entries.update((entries) => [
      ...entries.filter((entry) => entry.eventId !== newEntry.eventId),
      newEntry,
    ]);
    this.save();
  }

  removeFromCalendar(eventId: number): void {
    this.entries.update((entries) => entries.filter((entry) => entry.eventId !== eventId));
    this.save();
  }

  // "Change" on My calendar: Phone call -> Text -> No reminder -> Phone call
  changeReminder(eventId: number): void {
    this.entries.update((entries) =>
      entries.map((entry) => {
        if (entry.eventId !== eventId) {
          return entry;
        }
        const nextIndex = (REMINDER_ORDER.indexOf(entry.reminder) + 1) % REMINDER_ORDER.length;
        return { ...entry, reminder: REMINDER_ORDER[nextIndex] };
      }),
    );
    this.save();
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries()));
  }

  private load(): CalendarEntry[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }
}
