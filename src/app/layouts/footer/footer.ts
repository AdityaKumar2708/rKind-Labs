import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  constructor(
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) { }

  currentYear = new Date().getFullYear();

  formData = {
    name: '',
    email: '',
    service: '',
    message: '',
  };

  submitted = false;
  submitting = false;

  async onSubmit(): Promise<void> {
    if (
      !this.formData.name.trim() ||
      !this.formData.email.trim() ||
      !this.formData.service ||
      !this.formData.message.trim()
    ) {
      alert('Please fill in all required fields.');
      return;
    }

    if (this.submitting) return;

    this.ngZone.run(() => {
      this.submitting = true;
      this.cdr.detectChanges();
    });

    const templateParams = {
      name: this.formData.name.trim(),
      email: this.formData.email.trim(),
      service: this.formData.service,
      message: this.formData.message.trim(),
    };

    try {
      await emailjs.send(
        environment.emailjs.serviceId,
        environment.emailjs.templateId,
        templateParams,
        {
          publicKey: environment.emailjs.publicKey,
        }
      );

      this.ngZone.run(() => {
        this.submitted = true;

        this.formData = {
          name: '',
          email: '',
          service: '',
          message: '',
        };

        this.submitting = false;
        this.cdr.detectChanges();
      });

    } catch (error) {
      this.ngZone.run(() => {
        this.submitting = false;
        this.cdr.detectChanges();
      });

      console.error('EmailJS submission failed:', error);
      alert('Inquiry could not be sent. Please try again.');
    }
  }
}