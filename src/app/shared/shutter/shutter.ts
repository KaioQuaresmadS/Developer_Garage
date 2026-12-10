import { Component, inject, output, signal } from '@angular/core';
import { ProfileCard } from '../profile-card/profile-card';
import { ResponsiveService } from '../../core/services/responsive.service';

@Component({
  selector: 'app-shutter',
  standalone: true,
  imports: [ProfileCard],
  templateUrl: './shutter.html',
  styleUrl: './shutter.scss',
})
export class Shutter {
  readonly opened = output<void>();
  readonly responsive = inject(ResponsiveService);
  readonly state = signal<'closed' | 'open' | 'dragging'>('closed');
  readonly dragProgress = signal(0);
  private pointerStartY = 0;
  private draggingPointer: number | null = null;

  // Aciona a navegação imediatamente, sem movimento ou atraso do portão.
  open(): void {
    this.state.set('open');
    this.dragProgress.set(100);
    this.opened.emit();
  }

  pointerDown(event: PointerEvent): void {
    if (this.state() === 'open') return;
    this.draggingPointer = event.pointerId;
    this.pointerStartY = event.clientY;
    this.state.set('dragging');
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  pointerMove(event: PointerEvent): void {
    if (this.draggingPointer !== event.pointerId) return;
    const distance = Math.max(0, this.pointerStartY - event.clientY);
    this.dragProgress.set(Math.min(100, Math.round((distance / 240) * 100)));
  }

  pointerUp(event: PointerEvent): void {
    if (this.draggingPointer !== event.pointerId) return;
    this.draggingPointer = null;
    if (this.dragProgress() >= 35) this.open();
    else {
      this.state.set('closed');
      this.dragProgress.set(0);
    }
  }
}
