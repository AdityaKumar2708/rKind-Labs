
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear = 2023;

  formData = {
    name: '',
    email: '',
    service: '',
    message: '',
  };

  submitted = false;

  onSubmit(): void {
    if (
      !this.formData.name.trim() ||
      !this.formData.email.trim() ||
      !this.formData.service ||
      !this.formData.message.trim()
    ) {
      return;
    }

    // Firebase submission will be connected later.
    this.submitted = true;
  }
}
