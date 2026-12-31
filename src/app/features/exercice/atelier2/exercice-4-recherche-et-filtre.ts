import { Component, computed, inject, signal } from '@angular/core';
import { CollectiviteListComponent } from './exercice-1-composants';
import { CollectiviteService } from './exercice-2-collectivite.service';

/**
 * Exercice 4 – Recherche locale par nom et filtre par région.
 *
 * Idée clé : on ne MODIFIE jamais la liste d'origine. On stocke seulement ce
 * que l'utilisateur a saisi (recherche, region) et on CALCULE la liste filtrée
 * à partir de là, avec computed().
 *
 *   recherche ─┐
 *   region ────┼─► computed() ─► collectivitesFiltrees ─► liste à l'écran
 *   service ───┘
 *
 * computed() se recalcule tout seul quand un des signaux lus change, et
 * garde son résultat en mémoire sinon (pas de calcul inutile).
 */
@Component({
  selector: 'app-exercice-recherche',
  imports: [CollectiviteListComponent],
  template: `
    <h2>Collectivités</h2>

    <div class="filtres">
      <label>
        Rechercher par nom
        <!--
          (input) se déclenche à chaque frappe.
          $any($event.target).value : on lit le texte saisi.
          Pas besoin de FormsModule pour un simple champ ; les formulaires
          réactifs viendront à l'atelier 3.
        -->
        <input type="search" [value]="recherche()" (input)="recherche.set($any($event.target).value)" />
      </label>

      <label>
        Région
        <select [value]="region()" (change)="region.set($any($event.target).value)">
          <option value="">Toutes les régions</option>
          @for (r of regions; track r) {
            <option [value]="r">{{ r }}</option>
          }
        </select>
      </label>
    </div>

    <!-- aria-live : un lecteur d'écran annonce le nouveau nombre de résultats. -->
    <p aria-live="polite">{{ collectivitesFiltrees().length }} résultat(s)</p>

    <app-exercice-collectivite-list [collectivites]="collectivitesFiltrees()" />
  `,
  styles: `
    .filtres {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
  `,
})
export default class ExerciceRecherche {
  // inject() : Angular nous donne l'instance unique du service.
  private readonly service = inject(CollectiviteService);

  /** Texte saisi par l'utilisateur. */
  readonly recherche = signal('');
  /** Région choisie ; '' signifie « toutes ». */
  readonly region = signal('');

  /** Les régions du service, pour le <select>. */
  readonly regions = this.service.regions();

  /** Liste calculée : change dès que recherche, region ou les données changent. */
  readonly collectivitesFiltrees = computed(() => {
    // trim() retire les espaces ; toLowerCase() rend la recherche insensible à la casse.
    const texte = this.recherche().trim().toLowerCase();
    const region = this.region();

    return this.service.collectivites().filter((c) => {
      // Les deux conditions doivent être vraies (ET logique).
      const correspondNom = c.nom.toLowerCase().includes(texte); // '' est inclus dans tout
      const correspondRegion = region === '' || c.region === region;
      return correspondNom && correspondRegion;
    });
  });
}
