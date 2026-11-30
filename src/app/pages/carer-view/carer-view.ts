import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CalendarService } from '../../services/calendar.service';
import { EventService } from '../../services/event.service';
import { REMINDER_LABELS } from '../../models/calendar-entry';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-carer-view',
  imports: [RouterLink, PageHeader],
  templateUrl: './carer-view.html',
})
export class CarerView {
  readonly name = input<string>('Margaret'); // from the query string, entered on Carer Setup

  protected readonly calendarService = inject(CalendarService);
  private readonly eventService = inject(EventService);

  protected readonly reminderLabels = REMINDER_LABELS;
  protected readonly displayName = computed(() => this.name() || 'Margaret');

  // Events they haven't added yet, so the carer can suggest them
  protected readonly notBookedEvents = computed(() =>
    this.eventService.events().filter((communityEvent) => !this.calendarService.getEntry(communityEvent.id)),
  );

  // Prototype only: suggestions aren't sent anywhere
  protected readonly suggestedEventIds = signal<number[]>([]);

  suggest(eventId: number): void {
    this.suggestedEventIds.update((eventIds) => [...eventIds, eventId]);
  }
}