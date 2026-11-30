import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-carer-setup',
  imports: [PageHeader],
  templateUrl: './carer-setup.html',
})
export class CarerSetup {
  private readonly router = inject(Router);

  protected readonly relationships = ['Parent', 'Partner', 'Friend', 'Other'];

  // Prototype only: nothing is saved, it goes straight to the carer view
  createAccount(theirName: string): void {
    this.router.navigate(['/carer'], { queryParams: { name: theirName.trim() || 'Margaret' } });
  }
}