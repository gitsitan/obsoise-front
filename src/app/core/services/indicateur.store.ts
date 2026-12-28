import { Injectable, signal } from '@angular/core';
import { IndicateurValeur } from '../models/oise.dto';

/**
 * Une donnée = une seule source de vérité (slide 2.6) : les valeurs de l'indicateur affiché.
 * Un service par fonctionnalité + des signaux suffisent pour ObsOISE.
 */
@Injectable({ providedIn: 'root' })
export class IndicateurStore {
  private readonly items = signal<IndicateurValeur[]>([]);
  readonly valeurs = this.items.asReadonly();

  setValeurs(data: IndicateurValeur[]): void {
    this.items.set(data);
  }
}
