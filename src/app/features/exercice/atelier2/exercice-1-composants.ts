import { Component, input, output } from '@angular/core';
import { Collectivite } from '../atelier1/exercice-4-interfaces';

/**
 * Exercice 1 – Créer KpiCardComponent et CollectiviteListComponent.
 *
 * Ce sont deux composants « de présentation » (on dit aussi « bêtes ») :
 *   - ils reçoivent leurs données par input()  (parent → enfant) ;
 *   - ils préviennent leur parent par output() (enfant → parent) ;
 *   - ils ne savent NI d'où viennent les données, NI ce que le parent en fait.
 * C'est ce qui les rend réutilisables partout.
 */

// ---------------------------------------------------------------------------
// 1. Le modèle d'une carte d'indicateur
// ---------------------------------------------------------------------------

/** Ce qu'une carte a besoin pour s'afficher. */
export interface Kpi {
  code: string; // identifiant technique, ex. 'TX_SESSIONS'
  libelle: string; // texte affiché, ex. 'Taux de tenue des sessions'
  valeur: string; // déjà formatée, ex. '78 %'
}

// ---------------------------------------------------------------------------
// 2. KpiCardComponent : une carte d'indicateur
// ---------------------------------------------------------------------------

@Component({
  selector: 'app-exercice-kpi-card',
  template: `
    <article class="carte">
      <h3>{{ kpi().libelle }}</h3>
      <strong>{{ kpi().valeur }}</strong>

      <!--
        (click) écoute le clic du navigateur.
        open.emit(...) « lève la main » vers le parent en lui passant le code.
        La carte NE FAIT RIEN d'autre : c'est au parent de décider quoi faire.
      -->
      <button type="button" (click)="open.emit(kpi().code)">
        Détail<span class="sr-only"> : {{ kpi().libelle }}</span>
      </button>
    </article>
  `,
  styles: `
    .carte {
      border: 1px solid #ccc;
      border-radius: 0.5rem;
      padding: 1rem;
    }
    strong {
      display: block;
      font-size: 1.75rem;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
  `,
})
export class KpiCardComponent {
  /**
   * input.required<Kpi>() : le parent DOIT fournir la valeur, sinon la
   * compilation échoue. kpi est un signal en lecture seule : on le lit en
   * l'appelant comme une fonction, kpi(), dans la classe comme dans le template.
   */
  readonly kpi = input.required<Kpi>();

  /**
   * output<string>() : l'événement que la carte envoie au parent.
   * Le parent l'écoute avec (open)="...". $event contient le string émis.
   * On évite d'appeler cet output « click », pour ne pas le confondre
   * avec l'événement natif du navigateur.
   */
  readonly open = output<string>();
}

// ---------------------------------------------------------------------------
// 3. CollectiviteListComponent : la liste des collectivités
// ---------------------------------------------------------------------------

@Component({
  selector: 'app-exercice-collectivite-list',
  template: `
    <!-- Un tableau de données reste un <table> : c'est le bon élément HTML. -->
    <table>
      <caption class="sr-only">
        Liste des collectivités
      </caption>
      <thead>
        <tr>
          <th scope="col">Nom</th>
          <th scope="col">Type</th>
          <th scope="col">Région</th>
          <th scope="col"><span class="sr-only">Action</span></th>
        </tr>
      </thead>
      <tbody>
        <!--
          @for remplace l'ancien *ngFor.
          track est OBLIGATOIRE : il donne à Angular une clé stable pour
          ne re-dessiner que les lignes qui changent. On suit l'id, jamais l'index.
        -->
        @for (c of collectivites(); track c.id) {
          <tr>
            <th scope="row">{{ c.nom }}</th>
            <td>{{ c.type }}</td>
            <td>{{ c.region }}</td>
            <td>
              <button type="button" (click)="selectionner.emit(c)">
                Voir la fiche<span class="sr-only"> de {{ c.nom }}</span>
              </button>
            </td>
          </tr>
        } @empty {
          <!-- @empty s'affiche quand la liste est vide : pas de tableau muet. -->
          <tr>
            <td colspan="4">Aucune collectivité ne correspond à la recherche.</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    table {
      border-collapse: collapse;
      width: 100%;
    }
    th,
    td {
      border-bottom: 1px solid #ddd;
      padding: 0.5rem;
      text-align: left;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
  `,
})
export class CollectiviteListComponent {
  /** La liste à afficher : déjà filtrée par le parent (voir exercice 4). */
  readonly collectivites = input.required<Collectivite[]>();

  /** On émet l'objet entier : le parent n'a pas à le rechercher ensuite. */
  readonly selectionner = output<Collectivite>();
}
