import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsComponent {
  // Form state
  formData = signal({
    name: '',
    email: '',
    message: '',
  });

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal(false);

  // Enhanced social links with metadata
  socialLinks: SocialLink[] = [
    {
      name: 'GitHub',
      url: 'https://github.com/MahmoodElbadri',
      icon: 'bi-github',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mahmoodelbadri/',
      icon: 'bi-linkedin',
    },
    {
      name: 'Email',
      url: 'mailto:mahmoud.elbadry357@gmail.com?subject=Professional%20Inquiry%20-%20CV%20Request&body=Dear%20Mahmoud%2C%0D%0A%0D%0AI%20hope%20this%20email%20finds%20you%20well.%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20was%20impressed%20by%20your%20technical%20expertise.%20I%20would%20like%20to%20request%20a%20copy%20of%20your%20CV%20to%20explore%20potential%20collaboration%20opportunities.%0D%0A%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0A%0D%0ABest%20regards%2C%0D%0A%5BName%5D%0D%0A%5BCompany%2FOrganization%5D',
      icon: 'bi-envelope-fill',
    },
  ];

  // Contact info cards
  contactInfo = [
    {
      icon: 'bi-geo-alt-fill',
      title: 'Location',
      value: 'Cairo, Egypt',
    },
    {
      icon: 'bi-clock-fill',
      title: 'Response Time',
      value: 'Within 24 hours',
    },
    {
      icon: 'bi-code-slash',
      title: 'Availability',
      value: 'Open to opportunities',
    },
  ];

  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.isSubmitting()) return;

    this.isSubmitting.set(true);
    this.submitError.set(false);

    try {
      const form = event.target as HTMLFormElement;
      const body = new URLSearchParams();
      new FormData(form).forEach((value, name) => body.set(name, String(value)));

      const response = await fetch('/', {
        method: 'POST',
        body,
      });
      if (!response.ok) throw new Error(`Contact submission failed (${response.status})`);

      this.submitSuccess.set(true);
      this.formData.set({ name: '', email: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => this.submitSuccess.set(false), 5000);
    } catch {
      this.submitError.set(true);
      setTimeout(() => this.submitError.set(false), 5000);
    } finally {
      this.isSubmitting.set(false);
    }
  }

  // Input focus animation handler
  onInputFocus(event: FocusEvent) {
    const input = event.target as HTMLElement;
    input.parentElement?.classList.add('focused');
  }

  onInputBlur(event: FocusEvent) {
    const input = event.target as HTMLElement;
    if (!(input as HTMLInputElement).value) {
      input.parentElement?.classList.remove('focused');
    }
  }
}
