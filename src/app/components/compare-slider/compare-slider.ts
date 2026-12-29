import {Component, input, signal} from '@angular/core';

@Component({
  selector: 'app-compare-slider',
  imports: [],
  templateUrl: './compare-slider.html',
  styleUrl: './compare-slider.css',
})
export class CompareSlider {
  readonly image = input.required<string>();
  protected readonly position = signal(50);
}
