import { Injectable, effect, signal } from '@angular/core';

export type TextSize = 'normal' | 'large' | 'extra-large';

const TEXT_SIZE_KEY = 'together-text-size';
const TEXT_SIZE_SCALE: Record<TextSize, string> = {
  normal: '100%',
  large: '115%',
  'extra-large': '130%',
};

@Injectable({ providedIn: 'root' })
export class SettingsService {
  readonly textSize = signal<TextSize>((localStorage.getItem(TEXT_SIZE_KEY) as TextSize) ?? 'normal');
  readonly textSizeDialogOpen = signal(false);
  readonly helpDialogOpen = signal(false);

  constructor() {
    // All sizes in the styles use rem, so changing the root font size scales the whole app
    effect(() => {
      document.documentElement.style.fontSize = TEXT_SIZE_SCALE[this.textSize()];
      localStorage.setItem(TEXT_SIZE_KEY, this.textSize());
    });
  }
}
