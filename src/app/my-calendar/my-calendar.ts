import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { EventService } from '../services/event.service';

@Component({
  selector: 'app-my-calendar',
  imports: [DatePipe],
  templateUrl: './my-calendar.html',
})
export class MyCalendar {
  protected readonly eventService = inject(EventService);
}
