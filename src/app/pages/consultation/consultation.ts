import { Component, ElementRef, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EMAILJS } from '../../core/config';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured';

const today = () => new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd, local time

@Component({
  imports: [ReactiveFormsModule],
  templateUrl: './consultation.html',
  styleUrl: './consultation.css',
})
export default class Consultation {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly status = signal<Status>('idle');
  protected readonly today = today();

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S.*\S/), Validators.maxLength(80)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^\s*(\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}\s*$/)],
    ],
    email: ['', [Validators.required, Validators.email]],
    city: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(60)]],
    property: ['Apartment'],
    budget: ['Not sure yet'],
    date: [
      '',
      (c: AbstractControl<string>) => (c.value && c.value < today() ? { past: true } : null),
    ],
    message: [''],
    website: [''], // honeypot: people never see it
    consent: [false, Validators.requiredTrue],
  });

  protected readonly next = [
    'We call to understand your space and timing',
    'We agree a time to visit or meet online',
    'You receive a written design brief',
  ];

  protected readonly inputs = [
    {
      name: 'name',
      label: 'Full name',
      type: 'text',
      autocomplete: 'name',
      error: 'Please enter your name.',
    },
    {
      name: 'phone',
      label: 'Mobile number',
      type: 'tel',
      autocomplete: 'tel',
      error: 'Please enter a 10-digit Indian mobile number.',
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      autocomplete: 'email',
      error: 'Please enter a valid email address.',
    },
    {
      name: 'city',
      label: 'City',
      type: 'text',
      autocomplete: 'address-level2',
      error: 'Please enter your city.',
    },
    {
      name: 'date',
      label: 'Preferred date (optional)',
      type: 'date',
      autocomplete: 'off',
      error: 'Please choose today or a later date.',
    },
  ];
  protected readonly selects = [
    {
      name: 'property',
      label: 'Property type',
      options: ['Apartment', 'Villa or house', 'Kitchen only', 'Office or studio'],
    },
    {
      name: 'budget',
      label: 'Indicative budget',
      options: ['Not sure yet', 'Under ₹5 lakh', '₹5–10 lakh', '₹10–25 lakh', 'Above ₹25 lakh'],
    },
  ];
  protected readonly messages: Record<Status, string> = {
    idle: '',
    sending: 'Sending your request…',
    sent: 'Thank you. Your request has been sent.',
    failed: 'Your request could not be sent. Please try again in a moment.',
    unconfigured: 'Online booking is not switched on yet, so your request was not sent.',
  };

  protected invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.touched && control.invalid;
  }

  protected async submit(): Promise<void> {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.status.set('idle');
      this.form.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid')?.focus();
      return;
    }
    const { website, consent, ...params } = this.form.getRawValue();
    if (website) return;
    const { serviceId, templateId, publicKey } = EMAILJS;
    if (!serviceId || !templateId || !publicKey) {
      this.status.set('unconfigured');
      return;
    }
    this.status.set('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(serviceId, templateId, params, { publicKey });
      this.form.reset();
      this.status.set('sent');
    } catch (error) {
      console.error('Consultation request failed', error);
      this.status.set('failed');
    }
  }
}
