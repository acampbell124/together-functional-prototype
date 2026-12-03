import { Injectable, signal } from '@angular/core';
import { FRIENDS, Friend } from '../data/friends';

const STORAGE_KEY = 'together-friends';

@Injectable({ providedIn: 'root' })
export class FriendService {
  // Saved in localStorage so added friends survive a page refresh
  readonly friends = signal<Friend[]>(this.load());

  // The "Add a friend" pop-up (opened from Bring a friend and Profile)
  readonly addFriendDialogOpen = signal(false);

  addFriend(newFriend: Friend): void {
    this.friends.update((friends) => [...friends, newFriend]);
    this.save();
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.friends()));
  }

  // Starts with the sample friends (Mary and John) until a friend is added
  private load(): Friend[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : FRIENDS;
  }
}
