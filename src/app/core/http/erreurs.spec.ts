import { HttpErrorResponse } from '@angular/common/http';
import { messageErreur } from './erreurs';

const err = (status: number) => new HttpErrorResponse({ status, error: 'Trace interne: secret' });

describe('messageErreur', () => {
  it.each([
    [0, 'Hors ligne', true],
    [400, 'Filtre invalide', false],
    [404, 'Introuvable', false],
    [429, 'Trop de requêtes', true],
    [500, 'Erreur du serveur', true],
  ])('traduit le statut %i', (status, titre, reessayer) => {
    const m = messageErreur(err(status));
    expect(m.titre).toBe(titre);
    expect(m.reessayer).toBe(reessayer);
  });

  it('n’affiche jamais les détails internes du serveur', () => {
    const m = messageErreur(err(500));
    expect(JSON.stringify(m)).not.toContain('secret');
  });
});
