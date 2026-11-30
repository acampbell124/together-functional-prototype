import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsService, TextSize } from './services/settings.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly settings = inject(SettingsService);

  protected readonly textSizes: { value: TextSize; label: string }[] = [
    { value: 'normal', label: 'A' },
    { value: 'large', label: 'A+' },
    { value: 'extra-large', label: 'A++' },
  ];
}
