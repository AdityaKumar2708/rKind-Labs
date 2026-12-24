import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


interface Job {
  id: string;
  title: string;
  department: string;
  type: string;
  mode: string;
  experience: string;
  description: string;
  skills: string[];
  location: string;
  responsibilities: string[];
  requirements: string[];
}

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './careers.html',
  styleUrl: './careers.scss',
})
export class Careers {

  // Temporary sample data. Later this will come from Firestore.
  readonly jobs: Job[] = [
    {
      id: '01',
      title: 'Android Developer',
      department: 'Mobile Development',
      type: 'Full-time',
      mode: 'Remote / Hybrid',
      experience: '0–2 Years',
      location: 'India',
      description:
        'Build intuitive Android applications and contribute to reliable, user-focused mobile experiences.',
      skills: ['Java', 'Kotlin', 'Android Studio', 'Firebase'],
      responsibilities: [
        'Develop and maintain Android applications.',
        'Build responsive and user-friendly mobile interfaces.',
        'Integrate REST APIs and backend services.',
        'Debug, test and improve application performance.'
      ],
      requirements: [
        'Knowledge of Java or Kotlin.',
        'Understanding of Android SDK and Android Studio.',
        'Basic understanding of REST APIs and JSON.',
        'Knowledge of Firebase is an advantage.'
      ]
    },
    {
      id: '02',
      title: 'Frontend Developer',
      department: 'Web Development',
      type: 'Full-time',
      mode: 'Remote / Hybrid',
      experience: '0–2 Years',
      location: 'India',
      description:
        'Create responsive web experiences with modern frontend technologies and thoughtful user interfaces.',
      skills: ['Angular', 'TypeScript', 'HTML', 'SCSS'],
      responsibilities: [
        'Develop responsive web application interfaces.',
        'Build reusable frontend components.',
        'Integrate frontend applications with REST APIs.',
        'Maintain code quality and browser compatibility.'
      ],
      requirements: [
        'Knowledge of HTML, CSS and JavaScript.',
        'Understanding of TypeScript.',
        'Basic knowledge of Angular.',
        'Understanding of responsive web design.'
      ]
    },
    {
      id: '03',
      title: 'Backend Developer',
      department: 'Backend Engineering',
      type: 'Full-time',
      mode: 'Remote / Hybrid',
      experience: '0–2 Years',
      location: 'India',
      description:
        'Develop backend services, REST APIs and scalable systems that power digital products.',
      skills: ['Java', 'Spring Boot', 'REST API', 'SQL'],
      responsibilities: [
        'Develop and maintain backend services.',
        'Design and integrate REST APIs.',
        'Work with relational databases.',
        'Write maintainable and efficient backend code.'
      ],
      requirements: [
        'Knowledge of Core Java and OOP concepts.',
        'Understanding of Spring Boot.',
        'Basic knowledge of SQL databases.',
        'Understanding of REST API principles.'
      ]
    }
  ];

  selectedJob: Job | null = null;
  activeModal: 'details' | 'apply' | null = null;

  selectedResumeName = '';
  applicationSubmitted = false;

  application = {
    name: '',
    email: '',
    phone: '',
    coverLetter: ''
  };

  openDetails(job: Job): void {
    this.selectedJob = job;
    this.activeModal = 'details';
  }

  openApplication(job: Job): void {
    this.selectedJob = job;
    this.activeModal = 'apply';
    this.applicationSubmitted = false;
    this.selectedResumeName = '';
    this.application = {
      name: '',
      email: '',
      phone: '',
      coverLetter: ''
    };
  }

  closeModal(): void {
    this.activeModal = null;
    this.selectedJob = null;
    this.applicationSubmitted = false;
  }

  onResumeSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      this.selectedResumeName = '';
      return;
    }

    if (file.type !== 'application/pdf') {
      input.value = '';
      this.selectedResumeName = '';
      alert('Please select a PDF resume.');
      return;
    }

    this.selectedResumeName = file.name;
  }

  submitApplication(event: Event): void {
    event.preventDefault();

    // UI preview only. Firebase submission will be connected later.
    this.applicationSubmitted = true;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeModal();
  }
}
