import { Injectable, computed, signal } from '@angular/core';

/** Compte les requêtes en cours : l'indicateur de chargement global en dépend. */
@Injectable({ providedIn: 'root' })
export class ChargementService {
  private readonly compteur = signal(0);
  readonly actif = computed(() => this.compteur() > 0);

  debut(): void {
    this.compteur.update((n) => n + 1);
  }

  fin(): void {
    this.compteur.update((n) => Math.max(0, n - 1));
  }
}
