import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  addDoc,
  collection,
  serverTimestamp
} from 'firebase/firestore';

import {
  ref,
  uploadBytes,
  getDownloadURL
} from 'firebase/storage';

import { db, storage } from '../../firebase';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {

  constructor(private cdr: ChangeDetectorRef) { }

  showProjectModal = false;
  isSubmitting = false;

  successMessage = '';
  errorMessage = '';

  projectTypes = [
    {
      name: 'Android App',
      icon: '📱',
      description: 'Native Android application'
    },
    {
      name: 'Web App',
      icon: '🌐',
      description: 'Web-based software & platform'
    },
    {
      name: 'Website',
      icon: '💻',
      description: 'Business & e-commerce website'
    },
    {
      name: 'iOS App',
      icon: '🍎',
      description: 'Apple mobile application'
    },
    {
      name: 'Desktop Software',
      icon: '🖥️',
      description: 'Desktop & enterprise software'
    },
    {
      name: 'Automation / AI',
      icon: '⚡',
      description: 'AI tools & business automation'
    }
  ];

  project = {
    name: '',
    email: '',
    phone: '',
    type: '',
    description: ''
  };

  selectedFiles: File[] = [];

  openProjectModal() {
    this.showProjectModal = true;
    this.successMessage = '';
    this.errorMessage = '';
    document.body.style.overflow = 'hidden';
  }

  closeProjectModal() {
    if (this.isSubmitting) return;

    this.showProjectModal = false;
    document.body.style.overflow = '';
  }

  selectProjectType(type: string) {
    this.project.type = type;
  }

  onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    this.selectedFiles = Array.from(input.files || []);

    this.errorMessage = '';
  }

  async submitProject() {

    if (
      !this.project.name.trim() ||
      !this.project.email.trim() ||
      !this.project.phone.trim() ||
      !this.project.type ||
      !this.project.description.trim()
    ) {
      this.errorMessage = 'Please fill all required fields.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(this.project.email)) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    this.isSubmitting = true;
    this.cdr.detectChanges();
    this.errorMessage = '';
    this.successMessage = '';

    let currentStep = 'Starting submission';

    try {

      const uploadedFiles: {
        name: string;
        url: string;
        path: string;
      }[] = [];

      // Upload attachments to Firebase Storage
      for (const file of this.selectedFiles) {

        const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');

        const filePath =
          `project-inquiries/${Date.now()}_${crypto.randomUUID()}/${safeFileName}`;

        const storageRef = ref(storage, filePath);

        currentStep = 'Uploading file to Storage';
        await uploadBytes(storageRef, file);

        currentStep = 'Getting file download URL';
        const downloadURL = await getDownloadURL(storageRef);

        uploadedFiles.push({
          name: file.name,
          url: downloadURL,
          path: filePath
        });
      }

      currentStep = 'Saving inquiry to Firestore';

      // Save inquiry in Firestore
      await addDoc(collection(db, 'projectInquiries'), {

        name: this.project.name.trim(),

        email: this.project.email.trim().toLowerCase(),
        phone: this.project.phone.trim(),

        projectType: this.project.type,

        description: this.project.description.trim(),

        attachments: uploadedFiles,

        status: 'new',

        source: 'rKind Labs Website',

        createdAt: serverTimestamp()

      });

      this.successMessage =
        'Your project inquiry has been submitted successfully!';



      this.project = {
        name: '',
        email: '',
        phone: '',
        type: '',
        description: ''
      };
      this.selectedFiles = [];

      setTimeout(() => {
        this.showProjectModal = false;
        document.body.style.overflow = '';
        this.cdr.detectChanges();
      }, 1500);

    } catch (error: any) {

      console.error('Failed at:', currentStep);
      console.error('Firebase error code:', error.code);
      console.error('Firebase error message:', error.message);
      console.error('Full error:', error);

      this.errorMessage =
        `Failed at: ${currentStep} - ${error.message}`;

    } finally {
      this.isSubmitting = false;
      this.cdr.detectChanges();
    }
  }
}