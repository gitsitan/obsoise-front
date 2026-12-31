import { Component, computed, inject, input, output, signal } from '@angular/core';
import { Collectivite } from '../atelier1/exercice-4-interfaces';
import { CollectiviteListComponent, Kpi, KpiCardComponent } from './exercice-1-composants';
import { CollectiviteService } from './exercice-2-collectivite.service';

/**
 * Exercice 5 – Une fiche qui reçoit la collectivité sélectionnée.
 * Ce fichier assemble TOUT l'atelier 2 : c'est l'écran final (livrable).
 *
 *   ExerciceListeDetail (page / parent)
 *     ├─ filtres (recherche + région)
 *     ├─ app-exercice-collectivite-list   → émet « selectionner »
 *     └─ app-exercice-fiche               ← reçoit la collectivité (input)
 *           └─ app-exercice-kpi-card ×N   → émet « open »
 *
 * Le PARENT garde l'état (quelle collectivité est sélectionnée). La fiche, elle,
 * se contente d'afficher ce qu'on lui donne et de signaler « fermer ».
 */

// ---------------------------------------------------------------------------
// La fiche : composant enfant
// ---------------------------------------------------------------------------

@Component({
  selector: 'app-exercice-fiche',
  imports: [KpiCardComponent],
  template: `
    <section aria-labelledby="titre-fiche" class="fiche">
      <h2 id="titre-fiche">{{ collectivite().nom }}</h2>

      <dl>
        <dt>Code</dt>
        <dd>{{ collectivite().code }}</dd>
        <dt>Type</dt>
        <dd>{{ collectivite().type }}</dd>
        <dt>Région</dt>
        <dd>{{ collectivite().region }}</dd>
        <dt>Cercle</dt>
        <!-- Un conseil régional n'a pas de cercle : cercle vaut null. -->
        <dd>{{ collectivite().cercle ?? 'Sans objet' }}</dd>
      </dl>

      <div class="grille">
        @for (kpi of kpis(); track kpi.code) {
          <app-exercice-kpi-card [kpi]="kpi" (open)="open.emit($event)" />
        }
      </div>

      <button type="button" (click)="fermer.emit()">Fermer la fiche</button>
    </section>
  `,
  styles: `
    .fiche {
      border: 2px solid #1d4ed8;
      border-radius: 0.5rem;
      padding: 1rem;
      margin-top: 1.5rem;
    }
    .grille {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      margin: 1rem 0;
    }
  `,
})
export class FicheCollectiviteComponent {
  /** La collectivité à afficher : fournie par le parent. */
  readonly collectivite = input.required<Collectivite>();

  /** Relais : on remonte au parent l'événement open d'une carte. */
  readonly open = output<string>();

  /** output() sans type : l'événement ne porte aucune donnée. */
  readonly fermer = output<void>();

  /**
   * Cartes de la fiche, calculées depuis la collectivité reçue.
   * Valeurs fictives pour l'instant : l'API fournira les vraies à l'atelier 4.
   */
  readonly kpis = computed<Kpi[]>(() => [
    { code: 'TX_SESSIONS', libelle: 'Taux de tenue des sessions', valeur: '78 %' },
    { code: 'DELAI_PV', libelle: 'Délai de dépôt du PV', valeur: '12 j' },
  ]);
}

// ---------------------------------------------------------------------------
// La page : composant parent (export par défaut, pour le chargement paresseux)
// ---------------------------------------------------------------------------

@Component({
  selector: 'app-exercice-liste-detail',
  imports: [CollectiviteListComponent, FicheCollectiviteComponent],
  template: `
    <h1>Collectivités</h1>

    <div class="filtres">
      <label>
        Rechercher par nom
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

    <p aria-live="polite">{{ collectivitesFiltrees().length }} résultat(s)</p>

    <!-- selectionner émet une Collectivite : on la range dans le signal. -->
    <app-exercice-collectivite-list
      [collectivites]="collectivitesFiltrees()"
      (selectionner)="selection.set($event)"
    />

    <!--
      @if ... ; as c : tant que rien n'est sélectionné, la fiche n'existe pas.
      On passe l'objet "c" (garanti non null ici) à l'input de la fiche.
    -->
    @if (selection(); as c) {
      <app-exercice-fiche
        [collectivite]="c"
        (open)="indicateurDemande.set($event)"
        (fermer)="selection.set(null)"
      />
    }

    @if (indicateurDemande(); as code) {
      <p role="status">Indicateur demandé : <strong>{{ code }}</strong></p>
    }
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
export default class ExerciceListeDetail {
  private readonly service = inject(CollectiviteService);

  readonly recherche = signal('');
  readonly region = signal('');
  readonly regions = this.service.regions();

  /** La collectivité choisie ; null = aucune fiche ouverte. */
  readonly selection = signal<Collectivite | null>(null);
  readonly indicateurDemande = signal<string | null>(null);

  readonly collectivitesFiltrees = computed(() => {
    const texte = this.recherche().trim().toLowerCase();
    const region = this.region();
    return this.service
      .collectivites()
      .filter((c) => c.nom.toLowerCase().includes(texte) && (region === '' || c.region === region));
  });
}
