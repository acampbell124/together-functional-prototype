import { Routes } from '@angular/router';
import { LogIn } from './pages/log-in/log-in';
import { EventList } from './pages/event-list/event-list';
import { EventDetails } from './pages/event-details/event-details';
import { BringAFriend } from './pages/bring-a-friend/bring-a-friend';
import { MyCalendar } from './pages/my-calendar/my-calendar';
import { Profile } from './pages/profile/profile';

// Same flow as the Figma prototype
export const routes: Routes = [
  { path: '', component: LogIn },
  { path: 'events', component: EventList },
  { path: 'events/:id', component: EventDetails },
  { path: 'events/:id/friend', component: BringAFriend },
  { path: 'calendar', component: MyCalendar },
  { path: 'profile', component: Profile },
  { path: '**', redirectTo: '' },
];
