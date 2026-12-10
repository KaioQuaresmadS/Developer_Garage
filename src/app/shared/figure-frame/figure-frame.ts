import { Component, input } from '@angular/core';

@Component({
  selector: 'app-figure-frame',
  standalone: true,
  templateUrl: './figure-frame.html',
  styleUrl: './figure-frame.scss',
})
export class FigureFrame {
  readonly image = input.required<string>();
  readonly alt = input.required<string>();
  readonly caption = input.required<string>();
}
