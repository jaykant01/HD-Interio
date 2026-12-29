import { Component, input } from '@angular/core';
import content from '../../data/content.json';

import { Reveal } from '../../core/reveal';

@Component({
  imports: [Reveal],
  selector: 'app-project-card',
  host: { class: 'block' },
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  readonly project = input.required<(typeof content.projects)[number]>();
}
