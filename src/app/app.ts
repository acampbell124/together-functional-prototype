import { Component, ElementRef, afterRenderEffect, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsService, TextSize } from './services/settings.service';
import { FriendService } from './services/friend.service';

// Demo values for the "Add a friend" pop-up, filled in when an empty field is tapped
const DEMO_FRIEND_NAME = 'Sarah';
const DEMO_PHONE_NUMBER = '07700 900789';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly settings = inject(SettingsService);
  protected readonly friendService = inject(FriendService);

  protected readonly textSizes: { value: TextSize; label: string }[] = [
    { value: 'normal', label: 'A' },
    { value: 'large', label: 'A+' },
    { value: 'extra-large', label: 'A++' },
  ];

  // "Add a friend" pop-up
  protected readonly newFriendName = signal('');
  protected readonly newFriendPhoneNumber = signal('');
  protected readonly showNameMissing = signal(false);
  private readonly friendNameInput = viewChild<ElementRef<HTMLInputElement>>('friendNameInput');

  constructor() {
    // Move keyboard focus into the pop-up when it opens
    afterRenderEffect(() => this.friendNameInput()?.nativeElement.focus());
  }

  fillDemoName(): void {
    if (!this.newFriendName()) {
      this.newFriendName.set(DEMO_FRIEND_NAME);
    }
  }

  fillDemoPhoneNumber(): void {
    if (!this.newFriendPhoneNumber()) {
      this.newFriendPhoneNumber.set(DEMO_PHONE_NUMBER);
    }
  }

  saveFriend(): void {
    const friendName = this.newFriendName().trim();
    if (!friendName) {
      this.showNameMissing.set(true);
      return;
    }
    this.friendService.addFriend({
      name: friendName,
      relationship: 'friend',
      phoneNumber: this.newFriendPhoneNumber().trim(),
    });
    this.closeAddFriendDialog();
  }

  closeAddFriendDialog(): void {
    this.newFriendName.set('');
    this.newFriendPhoneNumber.set('');
    this.showNameMissing.set(false);
    this.friendService.addFriendDialogOpen.set(false);
  }
}
