import { Component, computed, inject, input } from '@angular/core';
import { CalendarService } from '../../services/calendar.service';
import { EventService } from '../../services/event.service';
import { REMINDER_LABELS } from '../../models/calendar-entry';
import { PageHeader } from '../../shared/page-header/page-header';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';

@Component({
  selector: 'app-my-calendar',
  imports: [PageHeader, BottomNav],
  templateUrl: './my-calendar.html',
})
export class MyCalendar {
  readonly added = input<string>(); // from the query string after adding an event

  protected readonly calendarService = inject(CalendarService);
  private readonly eventService = inject(EventService);

  protected readonly reminderLabels = REMINDER_LABELS;
  protected readonly addedEvent = computed(() => {
    const addedId = this.added();
    return addedId ? this.eventService.getEvent(Number(addedId)) : undefined;
  });
}
