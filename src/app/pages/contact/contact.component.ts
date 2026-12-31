
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="form-page">
      <div class="form-intro">
        <p class="eyebrow">GET IN TOUCH</p>
        <h1>Send us a message.</h1>
        <p class="muted">
          Have a question or a suggestion? Use the form below.
          This demonstration form validates your information locally;
          it does not send data to a server.
        </p>

        <div class="form-note">
          <strong>Good to know</strong>
          <p>
            Fields marked with * are required.
            Your message is not transmitted or stored.
          </p>
        </div>
      </div>

      <form
        class="contact-form"
        [formGroup]="contactForm"
        (ngSubmit)="submit()"
        novalidate
      >
        <label for="fullName">Full name *</label>
        <input
          id="fullName"
          type="text"
          formControlName="fullName"
          placeholder="Your name"
          [class.invalid]="showError('fullName')"
        />

        @if (showError('fullName')) {
          <small class="field-error">
            Please enter your name (at least 2 characters).
          </small>
        }

        <label for="email">Email address *</label>
        <input
          id="email"
          type="email"
          formControlName="email"
          placeholder="you@example.com"
          [class.invalid]="showError('email')"
        />

        @if (showError('email')) {
          <small class="field-error">
            Enter a valid email address.
          </small>
        }

        <label for="topic">Topic *</label>
        <select
          id="topic"
          formControlName="topic"
          [class.invalid]="showError('topic')"
        >
          <option value="">Choose a topic</option>
          <option value="question">General question</option>
          <option value="suggestion">Suggestion</option>
          <option value="correction">Country information correction</option>
        </select>

        @if (showError('topic')) {
          <small class="field-error">
            Please choose a topic.
          </small>
        }

        <label for="message">Message *</label>
        <textarea
          id="message"
          rows="5"
          formControlName="message"
          placeholder="Write your message..."
          [class.invalid]="showError('message')"
        ></textarea>

        @if (showError('message')) {
          <small class="field-error">
            Your message must contain at least 10 characters.
          </small>
        }

        <button
          class="button button-primary submit-button"
          type="submit"
        >
          Submit message
        </button>

        @if (isSubmitted()) {
          <div class="success-message" role="status">
            Thank you, {{ submittedName }}!
            Your form passed validation.
            No message was sent to a server.
          </div>
        }
      </form>
    </section>
  `
})
export class ContactComponent {

  private readonly fb = inject(FormBuilder);

  submittedName = '';

  private success = false;

  contactFormSubmitted = false;

  readonly contactForm = this.fb.nonNullable.group({
    fullName: [
      '',
      [Validators.required, Validators.minLength(2)]
    ],

    email: [
      '',
      [Validators.required, Validators.email]
    ],

    topic: [
      '',
      Validators.required
    ],

    message: [
      '',
      [Validators.required, Validators.minLength(10)]
    ]
  });

  showError(
    controlName: 'fullName' | 'email' | 'topic' | 'message'
  ): boolean {

    const control = this.contactForm.controls[controlName];

    return control.invalid &&
      (control.touched || this.contactFormSubmitted);
  }

  isSubmitted(): boolean {
    return this.success;
  }

  submit(): void {

    this.contactFormSubmitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.success = false;
      return;
    }

    this.submittedName =
      this.contactForm.controls.fullName.value;

    this.success = true;

    this.contactForm.reset({
      fullName: '',
      email: '',
      topic: '',
      message: ''
    });

    this.contactFormSubmitted = false;
  }
}
