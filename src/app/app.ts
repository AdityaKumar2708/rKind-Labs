
import { Component } from '@angular/core';

import { Header } from './layouts/header/header';
import { Hero } from './layouts/hero/hero';
import { Footer } from './layouts/footer/footer';

import { About } from './sections/about/about';
import { Services } from './sections/services/services';
import { Projects } from './sections/projects/projects';
import { Careers } from './sections/careers/careers';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Hero,
    About,
    Services,
    Projects,
    Careers,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App { }
