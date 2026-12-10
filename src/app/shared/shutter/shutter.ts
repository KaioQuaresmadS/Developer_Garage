import { Component, output } from '@angular/core';
import { ProfileCard } from '../profile-card/profile-card';

@Component({
  selector: 'app-shutter',
  standalone: true,
  imports: [ProfileCard],
  templateUrl: './shutter.html',
  styleUrl: './shutter.scss',
})
export class Shutter {
  readonly opened = output<void>();

  // Aciona a navegação imediatamente, sem movimento ou atraso do portão.
  open(): void {
    this.opened.emit();
  }
}
