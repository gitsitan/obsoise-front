import { TestBed } from '@angular/core/testing';
import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { ValeurIndicateurPipe } from './valeur-indicateur.pipe';

describe('ValeurIndicateurPipe', () => {
  let pipe: ValeurIndicateurPipe;

  beforeEach(() => {
    registerLocaleData(localeFr);
    TestBed.configureTestingModule({
      providers: [ValeurIndicateurPipe, { provide: LOCALE_ID, useValue: 'fr-FR' }],
    });
    pipe = TestBed.inject(ValeurIndicateurPipe);
  });

  const normaliser = (s: string) => s.replace(/\s/g, ' ');

  it('affiche un taux en pourcentage', () => {
    expect(normaliser(pipe.transform(0.7386, 'TAUX'))).toBe('73,9 %');
  });

  it('affiche un délai en jours', () => {
    expect(normaliser(pipe.transform(12.5, 'JOURS'))).toBe('12,5 j');
  });

  it('affiche un effectif', () => {
    expect(pipe.transform(841, 'NOMBRE').replace(/\s/g, '')).toBe('841');
  });

  it('affiche n/d sans valeur', () => {
    expect(pipe.transform(null, 'TAUX')).toBe('n/d');
  });
});
