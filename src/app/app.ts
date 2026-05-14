import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListeContacts } from './liste-contacts/liste-contacts';


@Component({
  selector: 'app-root',
  imports: [ListeContacts],
  template: `
    <app-liste-contacts/>
    
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion-contact-s3');
}
