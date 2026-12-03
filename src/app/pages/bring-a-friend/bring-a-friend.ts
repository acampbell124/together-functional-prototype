import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';
import { CalendarService } from '../../services/calendar.service';
import { ReminderType } from '../../models/calendar-entry';
import { FriendService } from '../../services/friend.service';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-bring-a-friend',
  imports: [PageHeader],
  templateUrl: './bring-a-friend.html',
})
export class BringAFriend {
  readonly id = input.required<string>(); // from the route: /events/:id/friend
  readonly reminder = input<ReminderType>('call'); // from the query string, chosen on Event Details

  private readonly router = inject(Router);
  private readonly eventService = inject(EventService);
  private readonly calendarService = inject(CalendarService);
  protected readonly friendService = inject(FriendService);

  protected readonly selectedFriend = signal(this.friendService.friends()[0]?.name ?? null);
  protected readonly communityEvent = computed(() => this.eventService.getEvent(Number(this.id())));

  sendInvite(): void {
    this.save(this.selectedFriend());
  }

  goAlone(): void {
    this.save(null);
  }

  private save(friendName: string | null): void {
    const eventId = Number(this.id());
    this.calendarService.addToCalendar({ eventId, friendName, reminder: this.reminder() ?? 'call' });
    this.router.navigate(['/calendar'], { queryParams: { added: eventId } });
  }
}
