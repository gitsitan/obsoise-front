import { HttpErrorResponse } from '@angular/common/http';

export interface MessageErreur {
  titre: string;
  detail: string;
  /** Proposer le bouton « Réessayer » ? */
  reessayer: boolean;
}

/**
 * Traduit une erreur HTTP en message clair (slide 5.2).
 * Jamais de trace ni de détail interne du serveur affichés à l'utilisateur.
 */
export function messageErreur(err: HttpErrorResponse): MessageErreur {
  switch (err.status) {
    case 0:
      return {
        titre: 'Hors ligne',
        detail:
          "L'API est injoignable (réseau coupé ou service arrêté). Réessayez dans un instant.",
        reessayer: true,
      };
    case 400:
      return {
        titre: 'Filtre invalide',
        detail:
          'Un des filtres est incorrect. Corrigez le champ signalé puis relancez la recherche.',
        reessayer: false,
      };
    case 404:
      return {
        titre: 'Introuvable',
        detail: "Cette ressource n'existe pas. Revenez à la liste.",
        reessayer: false,
      };
    case 429:
      return {
        titre: 'Trop de requêtes',
        detail: 'Doucement ! Patientez une minute avant de réessayer.',
        reessayer: true,
      };
    default:
      return {
        titre: 'Erreur du serveur',
        detail: 'Désolé, un problème est survenu. Revenez dans un instant.',
        reessayer: true,
      };
  }
}
