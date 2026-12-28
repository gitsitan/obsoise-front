import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Adresse inconnue : retour à l'accueil. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="vide">
      <h1>Page introuvable</h1>
      <p>Cette adresse n'existe pas dans l'observatoire.</p>
      <a class="bouton" routerLink="/tableau-de-bord">Retour au tableau de bord</a>
    </section>
  `,
})
export default class NotFoundComponent {}
