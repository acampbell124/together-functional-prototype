import { CommunityEvent } from '../models/community-event';

// Sample data matching the Figma prototype
export const SAMPLE_EVENTS: CommunityEvent[] = [
  {
    id: 1,
    title: 'Coffee Morning',
    category: 'coffee',
    location: 'Central Library',
    address: 'Central Library, Royal Avenue, Belfast',
    shortDate: 'Tue 1 Dec',
    fullDate: 'Tuesday 1 December',
    time: '11am – 12:30pm',
    price: 'Free',
    goingCount: 12,
    description:
      'A relaxed chat over tea, coffee and biscuits in the library café. Come for as long as you like. Newcomers are always welcome.',
    leader: 'Harold, volunteer',
    moreInfoUrl: 'https://www.librariesni.org.uk/',
    image: 'images/coffee-morning.jpg',
  },
  {
    id: 2,
    title: 'Walking Group',
    category: 'walking',
    location: 'Botanic Gardens',
    address: 'Botanic Gardens, Stranmillis Road, Belfast',
    shortDate: 'Sat 5 Dec',
    fullDate: 'Saturday 5 December',
    time: '10am – 11:30am',
    price: 'Free',
    goingCount: 8,
    description:
      'A gentle, flat walk around the gardens at an easy pace, finishing with a cuppa. Benches along the way if you need a rest.',
    leader: 'Mary, volunteer',
    moreInfoUrl: null,
    image: 'images/walking-group.jpg',
  },
  {
    id: 3,
    title: 'Quiz Night',
    category: 'quiz',
    location: 'Community Hall',
    address: 'Community Hall, Belfast',
    shortDate: 'Fri 4 Dec',
    fullDate: 'Friday 4 December',
    time: '7pm – 9pm',
    price: '£3',
    goingCount: 20,
    description:
      'A friendly quiz in small teams. Come on your own and we will find you a team. Tea, coffee and raffle included.',
    leader: 'Peter, volunteer',
    moreInfoUrl: null,
    image: 'images/quiz-night.jpg',
  },
];
