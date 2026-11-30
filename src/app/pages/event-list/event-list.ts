import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../services/event.service';
import { EventCategory } from '../../models/community-event';
import { PageHeader } from '../../shared/page-header/page-header';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';

type FilterOption = 'all' | EventCategory | 'free';

@Component({
  selector: 'app-event-list',
  imports: [RouterLink, PageHeader, BottomNav],
  templateUrl: './event-list.html',
})
export class EventList {
  private readonly eventService = inject(EventService);

  protected readonly filters: { value: FilterOption; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'coffee', label: 'Coffee & chat' },
    { value: 'walking', label: 'Walking' },
    { value: 'quiz', label: 'Quizzes' },
    { value: 'free', label: 'Free' },
  ];
  protected readonly selectedFilter = signal<FilterOption>('all');

  protected readonly visibleEvents = computed(() => {
    const filter = this.selectedFilter();
    return this.eventService.events().filter((communityEvent) => {
      if (filter === 'all') {
        return true;
      }
      if (filter === 'free') {
        return communityEvent.price === 'Free';
      }
      return communityEvent.category === filter;
    });
  });
}
