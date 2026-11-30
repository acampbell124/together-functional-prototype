import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-log-in',
  imports: [RouterLink],
  templateUrl: './log-in.html',
})
export class LogIn {
  private readonly router = inject(Router);
  protected readonly settings = inject(SettingsService);

  // Prototype only: no real code is sent, it goes straight to the events
  logIn(): void {
    this.router.navigate(['/events']);
  }
}