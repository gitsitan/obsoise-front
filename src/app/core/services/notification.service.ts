import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: number;
  type: 'erreur' | 'info';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private prochainId = 1;
  private readonly liste = signal<Notification[]>([]);
  readonly notifications = this.liste.asReadonly();

  erreur(message: string): void {
    this.ajouter('erreur', message);
  }

  info(message: string): void {
    this.ajouter('info', message);
  }

  fermer(id: number): void {
    this.liste.update((l) => l.filter((n) => n.id !== id));
  }

  private ajouter(type: Notification['type'], message: string): void {
    // Pas de doublon : une seule notification identique à la fois.
    if (this.liste().some((n) => n.message === message)) return;
    const id = this.prochainId++;
    this.liste.update((l) => [...l, { id, type, message }]);
    setTimeout(() => this.fermer(id), 6000);
  }
}
