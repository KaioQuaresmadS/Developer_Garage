import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stack-chips',
  standalone: true,
  templateUrl: './stack-chips.html',
  styleUrl: './stack-chips.scss',
})
export class StackChips {
  readonly items = input.required<string[]>();
}
