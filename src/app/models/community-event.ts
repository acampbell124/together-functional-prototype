export type EventCategory = 'coffee' | 'walking' | 'quiz';

export interface CommunityEvent {
  id: number;
  title: string;
  category: EventCategory;
  location: string;
  address: string;
  shortDate: string; // e.g. 'Tue 1 Dec'
  fullDate: string; // e.g. 'Tuesday 1 December'
  time: string; // e.g. '11am – 12:30pm'
  price: string; // 'Free' or e.g. '£3'
  goingCount: number;
  description: string;
  leader: string;
  moreInfoUrl: string | null;
  image: string; // path under public/, e.g. 'images/coffee-morning.jpg'
}
