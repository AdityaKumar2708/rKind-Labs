
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  theme: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {

  selectedProject: Project | null = null;

  readonly projects: Project[] = [
    {
      number: '01',
      name: 'Splity',
      category: 'Mobile Application',
      description:
        'An expense management application designed to simplify group expense tracking and bill splitting.',
      technologies: ['Android', 'Java', 'Firebase'],
      status: 'Paused',
      theme: 'blue',
    },
    {
      number: '02',
      name: 'E-commerce Platform',
      category: 'E-commerce',
      description:
        'A digital shopping platform with product discovery, cart management and streamlined order processing.',
      technologies: ['Angular', 'Firebase', 'Razorpay'],
      status: 'Live',
      theme: 'purple',
    },
    {
      number: '03',
      name: 'CRM System',
      category: 'Business Software',
      description:
        'A business management system designed to streamline client records, machine tracking and service operations.',
      technologies: ['Angular', 'Firebase', 'Automation'],
      status: 'Ongoing',
      theme: 'orange',
    },
    {
      number: '04',
      name: 'Attendifi',
      category: 'Productivity Application',
      description:
        'An attendance and salary management application designed to simplify employee attendance records.',
      technologies: ['Android', 'Java', 'Firebase'],
      status: 'Project',
      theme: 'green',
    },
  ];

  openProject(project: Project): void {
    this.selectedProject = project;
  }

  closeProject(): void {
    this.selectedProject = null;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeProject();
  }
}
