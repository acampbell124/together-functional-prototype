import { Component, inject, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-page-header',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './page-header.html',
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly greeting = input<string>();
  readonly backLink = input<string>(); // shows a Back button when set
  readonly showLogo = input(false);
  readonly showHelp = input(false);

  protected readonly settings = inject(SettingsService);
}
