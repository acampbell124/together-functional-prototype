import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-event-list',
  imports: [DatePipe],
  templateUrl: './event-list.html',
})
export class EventList {
  protected readonly eventService = inject(EventService);
}
