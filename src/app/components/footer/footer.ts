import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, SOCIAL } from '../../core/config';

const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/process', label: 'Process' },
  { path: '/projects', label: 'Past Projects' },
  { path: '/about', label: 'About Us' },
  { path: '/testimonials', label: 'Testimonials' },
];

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  host: { class: 'block bg-ink text-cream' },
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly contact = CONTACT;
  protected readonly year = new Date().getFullYear();
  protected readonly social = Object.entries(SOCIAL)
    .filter(([, url]) => url.startsWith('https://'))
    .map(([name, url]) => ({ name: name[0].toUpperCase() + name.slice(1), url }));
  protected readonly links = [
    { path: '/process', label: 'Process' },
    { path: '/projects', label: 'Past Projects' },
    { path: '/about', label: 'About Us' },
    { path: '/testimonials', label: 'Testimonials' },
  ];
  protected readonly services = [
    'Full homes',
    'Kitchens',
    'Bedrooms and wardrobes',
    'Offices and studios',
  ];

  protected toTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}
