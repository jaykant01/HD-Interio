import { Component } from '@angular/core';
import content from '../../data/content.json';
import { Cta } from '../../components/cta/cta';
import { PageHeading } from '../../components/page-heading/page-heading';

import { Reveal } from '../../core/reveal';

@Component({
  imports: [Reveal, PageHeading, Cta],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export default class About {
  protected readonly about = content.about;
}
