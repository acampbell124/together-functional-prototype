import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsService, TextSize } from '../../services/settings.service';
import { FriendService } from '../../services/friend.service';
import { PageHeader } from '../../shared/page-header/page-header';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, PageHeader, BottomNav],
  templateUrl: './profile.html',
})
export class Profile {
  protected readonly settings = inject(SettingsService);
  protected readonly friendService = inject(FriendService);

  // Prototype only: these switches are not saved yet
  protected readonly phoneCallReminders = signal(true);
  protected readonly textReminders = signal(false);

  protected readonly textSizes: { value: TextSize; label: string }[] = [
    { value: 'normal', label: 'A' },
    { value: 'large', label: 'A+' },
    { value: 'extra-large', label: 'A++' },
  ];
}
