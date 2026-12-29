import { Component, computed, signal } from '@angular/core';
import content from '../../data/content.json';
import { Cta } from '../../components/cta/cta';
import { PageHeading } from '../../components/page-heading/page-heading';
import { ProjectCard } from '../../components/project-card/project-card';

@Component({
  imports: [PageHeading, ProjectCard, Cta],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export default class Projects {
  protected readonly sample = content.sampleContent;
  protected readonly types = ['All', ...new Set(content.projects.map((p) => p.type))];
  protected readonly filter = signal('All');
  protected readonly visible = computed(() =>
    content.projects.filter((p) => this.filter() === 'All' || p.type === this.filter()),
  );
}
