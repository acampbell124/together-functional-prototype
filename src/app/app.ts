import { Component } from '@angular/core';
import { EventList } from './event-list/event-list';
import { MyCalendar } from './my-calendar/my-calendar';

@Component({
  selector: 'app-root',
  imports: [EventList, MyCalendar],
  templateUrl: './app.html',
})
export class App {}
