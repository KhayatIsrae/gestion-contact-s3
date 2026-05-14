// liste-contacts.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { StatsContacts } from '../stats-contacts/stats-contacts';
import { HighlightDirective } from '../hilight';
import { Survol } from '../survol';

@Component({
  selector: 'app-liste-contacts',
  imports: [CommonModule,StatsContacts,HighlightDirective,Survol],
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',
})
export class ListeContacts implements OnInit {
  contacts: Contact[] = [];
  filtreActif: boolean | null = null;
  // Proprieté calculée : retourne la liste filtrée
  get contactsFiltres(): Contact[] {
    if (this.filtreActif === null) return this.contacts;
    return this.contacts.filter(c => c.actif === this.filtreActif);
  }

  ngOnInit(): void {
    this.contacts = [
      { nom: 'Ahmed Benali', email: 'ahmed@ma', actif: true, score: 16, role: 'admin' },
      { nom: 'Sara Alami', email: 'sara@ma', actif: false, score: 8, role: 'user' },
      { nom: 'Omar Tazi', email: 'omar@ma', actif: true, score: 18, role: 'admin' },
      { nom: 'Laila Rami', email: 'laila@ma', actif: true, score: 11, role: 'guest' },
      { nom: 'Youssef El', email: 'youssef@ma', actif: false, score: 6, role: 'user' },
    ];
  }
}
