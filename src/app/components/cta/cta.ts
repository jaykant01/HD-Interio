import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import { Reveal } from '../../core/reveal';

@Component({
  selector: 'app-cta',
  imports: [
    RouterLink
  ],
  templateUrl: './cta.html',
  styleUrl: './cta.css',
})
export class Cta {

}
