
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  readonly services = [
    {
      number: '01',
      icon: '⌘',
      title: 'Android App Development',
      description:
        'Custom Android applications designed to deliver seamless user experiences and solve real-world business challenges.',
      technologies: ['Java', 'Kotlin', 'Firebase'],
      theme: 'blue',
    },
    {
      number: '02',
      icon: '◈',
      title: 'Web Development',
      description:
        'Modern, responsive websites and web applications built to strengthen your digital presence and business operations.',
      technologies: ['Angular', 'HTML', 'SCSS'],
      theme: 'purple',
    },
    {
      number: '03',
      icon: '⌘',
      title: 'Backend & API Development',
      description:
        'Reliable backend systems and secure APIs that connect applications, manage data and power digital products.',
      technologies: ['Java', 'Spring Boot', 'REST APIs'],
      theme: 'orange',
    },
    {
      number: '04',
      icon: '↗',
      title: 'Business Automation',
      description:
        'Smart automation solutions that reduce repetitive work, simplify workflows and improve operational efficiency.',
      technologies: ['API Integration', 'Firebase', 'Workflow Automation'],
      theme: 'green',
    },
  ];
}
