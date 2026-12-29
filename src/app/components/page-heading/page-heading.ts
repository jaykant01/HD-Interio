import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-heading',
  host: { class: '-mt-20 block' },
  templateUrl: './page-heading.html',
  styleUrl: './page-heading.css',
})
export class PageHeading {
  readonly heading = input.required<string>();
  readonly intro = input('');
  readonly image = input('photos/lounge.jpg');
}
