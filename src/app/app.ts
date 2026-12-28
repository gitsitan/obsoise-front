import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ChargementService } from './core/services/chargement.service';
import { NotificationsComponent } from './shared/components/notifications.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NotificationsComponent],
  templateUrl: './app.html',
})
export class App {
  protected chargement = inject(ChargementService);
  protected liens = [
    { chemin: '/tableau-de-bord', libelle: 'Tableau de bord' },
    { chemin: '/territoires', libelle: 'Territoires' },
    { chemin: '/indicateurs', libelle: 'Indicateurs' },
    { chemin: '/qualite', libelle: 'Qualité des données' },
  ];
}
