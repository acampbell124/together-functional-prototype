import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';
import { CalendarService } from '../../services/calendar.service';
import { REMINDER_LABELS, ReminderType } from '../../models/calendar-entry';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-event-details',
  imports: [PageHeader],
  templateUrl: './event-details.html',
})
export class EventDetails {
  readonly id = input.required<string>(); // from the route: /events/:id

  private readonly router = inject(Router);
  private readonly eventService = inject(EventService);
  private readonly calendarService = inject(CalendarService);

  protected readonly communityEvent = computed(() => this.eventService.getEvent(Number(this.id())));
  protected readonly reminderOptions = Object.entries(REMINDER_LABELS) as [ReminderType, string][];

  // Starts as the saved choice (if this event is already in the calendar), else Phone call
  protected readonly selectedReminder = linkedSignal<ReminderType>(
    () => this.calendarService.getEntry(Number(this.id()))?.reminder ?? 'call',
  );

  protected mapsLink(address: string): string {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
  }

  addToCalendar(): void {
    const eventId = Number(this.id());
    this.calendarService.addToCalendar({
      eventId,
      friendName: this.calendarService.getEntry(eventId)?.friendName ?? null,
      reminder: this.selectedReminder(),
    });
    this.router.navigate(['/calendar'], { queryParams: { added: eventId } });
  }

  bringAFriend(): void {
    this.router.navigate(['/events', this.id(), 'friend'], { queryParams: { reminder: this.selectedReminder() } });
  }
}
