import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';

describe('ContactComponent form validation', () => {
  let component: ContactComponent;
  beforeEach(() => { TestBed.configureTestingModule({ imports: [ContactComponent] }); const fixture = TestBed.createComponent(ContactComponent); component = fixture.componentInstance; fixture.detectChanges(); });
  it('starts with an invalid form because required fields are empty', () => expect(component.contactForm.invalid).toBeTrue());
  it('accepts valid form values and shows successful local submission', () => {
    component.contactForm.setValue({ fullName: 'Priya Example', email: 'priya@example.com', topic: 'question', message: 'I have a question about a country.' });
    component.submit();
    expect(component.isSubmitted()).toBeTrue();
    expect(component.submittedName).toBe('Priya Example');
  });
  it('does not submit invalid email values', () => {
    component.contactForm.setValue({ fullName: 'Priya', email: 'not-an-email', topic: 'question', message: 'This message is long enough.' });
    component.submit();
    expect(component.isSubmitted()).toBeFalse();
    expect(component.contactForm.controls.email.invalid).toBeTrue();
  });
});