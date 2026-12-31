import { Injectable, signal } from '@angular/core';
import { Collectivite } from '../atelier1/exercice-4-interfaces';

/**
 * Exercice 2 – Créer un CollectiviteService avec des données locales.
 *
 * Pourquoi un service ? Un composant sert à AFFICHER. Aller chercher les
 * données, c'est un autre métier : on le confie à un service.
 * Résultat : le jour où les données viendront de l'API (atelier 4), on ne
 * changera QUE ce fichier ; les composants resteront identiques.
 */

@Injectable({
  /**
   * providedIn: 'root' = Angular crée UNE seule instance (un singleton) pour
   * toute l'application et la fournit à qui la demande. Pas besoin de
   * l'enregistrer ailleurs.
   */
  providedIn: 'root',
})
export class CollectiviteService {
  /**
   * Données provisoires, codées en dur.
   * `#donnees` (avec le dièse) est un champ PRIVÉ au sens JavaScript :
   * personne en dehors de la classe ne peut le modifier par erreur.
   * On expose uniquement une lecture seule (voir `collectivites` plus bas).
   */
  readonly #donnees = signal<Collectivite[]>([
    { id: 1, code: '0110010101', nom: 'Sadiola', type: 'COMMUNE_RURALE', region: 'Kayes', cercle: 'Kéniéba' },
    { id: 2, code: '0110010201', nom: 'Kayes', type: 'COMMUNE_URBAINE', region: 'Kayes', cercle: 'Kayes' },
    { id: 3, code: '0210010101', nom: 'Koulikoro', type: 'COMMUNE_URBAINE', region: 'Koulikoro', cercle: 'Koulikoro' },
    { id: 4, code: '0310010101', nom: 'Sikasso', type: 'COMMUNE_URBAINE', region: 'Sikasso', cercle: 'Sikasso' },
    { id: 5, code: '0410010101', nom: 'Ségou', type: 'COMMUNE_URBAINE', region: 'Ségou', cercle: 'Ségou' },
    { id: 6, code: '0110000000', nom: 'Conseil régional de Kayes', type: 'CONSEIL_REGIONAL', region: 'Kayes', cercle: null },
  ]);

  /**
   * Vue en LECTURE SEULE : asReadonly() retire la méthode set().
   * Les composants peuvent lire collectivites(), mais pas la remplacer.
   */
  readonly collectivites = this.#donnees.asReadonly();

  /** Les régions distinctes, pour alimenter la liste déroulante du filtre. */
  regions(): string[] {
    // Set supprime les doublons ; [...] le retransforme en tableau ; sort() trie.
    return [...new Set(this.#donnees().map((c) => c.region))].sort();
  }

  /** Cherche une collectivité par son id ; undefined si elle n'existe pas. */
  parId(id: number): Collectivite | undefined {
    return this.#donnees().find((c) => c.id === id);
  }
}
